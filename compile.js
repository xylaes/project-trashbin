const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');

const TRASH_DIR = path.join(__dirname, 'trash');
const SCHEMA_PATH = path.join(TRASH_DIR, 'schema.json');
const OUTPUT_PATH = path.join(__dirname, 'src', 'public', 'trash-data.json');

console.log('🗑️  Compiling digital trash database...');

// 1. Read and parse JSON schema
if (!fs.existsSync(SCHEMA_PATH)) {
  console.error('❌ Error: schema.json not found in trash/ directory.');
  process.exit(1);
}
const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));

// 2. Initialize Ajv validator
const ajv = new Ajv({ allErrors: true });
const validate = ajv.compile(schema);

// Ensure output directory exists
const outputDir = path.dirname(OUTPUT_PATH);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 3. Read trash files
if (!fs.existsSync(TRASH_DIR)) {
  console.error('❌ Error: trash/ directory does not exist.');
  process.exit(1);
}

const files = fs.readdirSync(TRASH_DIR);
const contributions = [];
let hasErrors = false;

files.forEach(file => {
  // Skip schema.json and non-JSON files
  if (file === 'schema.json' || !file.endsWith('.json')) {
    return;
  }

  const filePath = path.join(TRASH_DIR, file);
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    // Validate schema
    const valid = validate(data);
    if (!valid) {
      console.warn(`⚠️  Validation failed for: ${file}`);
      validate.errors.forEach(err => {
        console.warn(`   - Path "${err.instancePath}": ${err.message}`);
      });
      hasErrors = true;
    } else {
      contributions.push(data);
    }
  } catch (err) {
    console.error(`❌ Error parsing file ${file}:`, err.message);
    hasErrors = true;
  }
});

// 4. Fail build in CI environment if there are schema or parsing errors
if (hasErrors && process.env.CI) {
  console.error('❌ CI Build failed due to schema validation errors in contributions.');
  process.exit(1);
}

// 5. Write bundled contributions to output path
fs.writeFileSync(OUTPUT_PATH, JSON.stringify(contributions, null, 2), 'utf8');

console.log(`✅ Success! Compiled ${contributions.length} trash contribution(s) to ${OUTPUT_PATH}`);
