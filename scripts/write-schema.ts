import { schema } from "@/graphql/schema";
import { printSchema } from "graphql";
import { writeFileSync } from "fs";
import { resolve } from "path";

const schemaString = printSchema(schema);
const outputPath = resolve(process.cwd(), "schema.graphql");

writeFileSync(outputPath, schemaString);

console.log(`Schema written to ${outputPath}`);
