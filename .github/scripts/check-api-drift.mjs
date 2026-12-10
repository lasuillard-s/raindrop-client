import { readFileSync, readdirSync } from "node:fs";
import { basename, resolve } from "node:path";
import ts from "typescript";
import { parse } from "yaml";

const fixtureDir = resolve("tests/__typechecks__");
const fixtures = readdirSync(fixtureDir)
  .filter((name) => name.endsWith(".test-d.ts"))
  .map((name) => resolve(fixtureDir, name))
  .sort();
if (fixtures.length === 0) {
  throw new Error(
    "The recording refresh produced no response type assertions.",
  );
}

const formatHost = {
  getCanonicalFileName: (name) => name,
  getCurrentDirectory: ts.sys.getCurrentDirectory,
  getNewLine: () => ts.sys.newLine,
};

const config = ts.getParsedCommandLineOfConfigFile(
  "tsconfig.json",
  {},
  {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
      throw new Error(ts.formatDiagnostics([diagnostic], formatHost));
    },
  },
);
const program = ts.createProgram(fixtures, config.options);
const diagnostics = [...config.errors, ...ts.getPreEmitDiagnostics(program)];

const operations = new Map();
const { paths } = parse(readFileSync("openapi.yaml", "utf8"));
for (const [path, methods] of Object.entries(paths)) {
  for (const [method, operation] of Object.entries(methods)) {
    if (operation.operationId) {
      operations.set(operation.operationId, `${method.toUpperCase()} ${path}`);
    }
  }
}

// Assignment, excess property, missing property, and incompatible literal errors.
const mismatchCodes = new Set([2322, 2345, 2353, 2561, 2739, 2740, 2741, 2820]);

function includesPosition(node, position) {
  return node.getStart() <= position && position < node.getEnd();
}

function findResponseArgument(node, position) {
  if (
    ts.isCallExpression(node) &&
    ts.isIdentifier(node.expression) &&
    node.expression.text === "assertType"
  ) {
    return node.arguments.find((argument) =>
      includesPosition(argument, position),
    );
  }
  return ts.forEachChild(node, (child) =>
    includesPosition(child, position)
      ? findResponseArgument(child, position)
      : undefined,
  );
}

function fieldPath(node, position, path = "$") {
  if (ts.isObjectLiteralExpression(node)) {
    const property = node.properties.find((entry) =>
      includesPosition(entry, position),
    );
    if (property && ts.isPropertyAssignment(property)) {
      const name = property.name;
      const key = ts.isIdentifier(name)
        ? `.${name.text}`
        : `[${name.getText()}]`;
      return fieldPath(property.initializer, position, path + key);
    }
  }
  if (ts.isArrayLiteralExpression(node)) {
    const index = node.elements.findIndex((entry) =>
      includesPosition(entry, position),
    );
    if (index !== -1) {
      return fieldPath(node.elements[index], position, `${path}[${index}]`);
    }
  }
  return path;
}

const mismatches = new Set();
const otherErrors = [];
for (const diagnostic of diagnostics) {
  const { code, file, start } = diagnostic;
  const operation =
    file && operations.get(basename(file.fileName, ".test-d.ts"));
  const response =
    operation &&
    fixtures.includes(file.fileName) &&
    start !== undefined &&
    mismatchCodes.has(code) &&
    findResponseArgument(file, start);
  if (response) {
    mismatches.add(`${operation} ${fieldPath(response, start)} (TS${code})`);
  } else {
    otherErrors.push(diagnostic);
  }
}

if (otherErrors.length > 0) {
  console.error(ts.formatDiagnostics(otherErrors, formatHost));
  process.exitCode = 1;
} else if (mismatches.size > 0) {
  // Keep issue bodies independent of response values and Markdown in field names.
  console.log("~~~text");
  for (const mismatch of mismatches)
    console.log(mismatch.replace(/[\r\n~]/g, ""));
  console.log("~~~");
}
