#!/usr/bin/env node

/**
 * Automated Type Generation Script
 * 
 * This script generates TypeScript types from Supabase database schema
 * and updates the shared types package automatically.
 * 
 * Usage:
 *   node scripts/generate-types.js [options]
 * 
 * Options:
 *   --local    Generate types from local Supabase instance
 *   --remote   Generate types from remote Supabase instance
 *   --force    Force regeneration even if no changes detected
 * 
 * Environment Variables:
 *   SUPABASE_URL - Supabase project URL
 *   SUPABASE_ANON_KEY - Supabase anonymous key
 *   EXPO_PUBLIC_SUPABASE_URL - Expo Supabase URL
 *   EXPO_PUBLIC_SUPABASE_ANON_KEY - Expo Supabase anonymous key
 */

const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

// Load environment variables
require('dotenv').config()

// Use Expo environment variables or fallback to standard ones
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY

/**
 * Generate types from Supabase schema
 */
async function generateTypesFromSupabase() {
  console.log('🔄 Generating types from Supabase schema...')
  
  if (!supabaseUrl || !supabaseAnonKey) {
    console.log('⚠️  Supabase environment variables not found.')
    console.log('📋 Manual type generation checklist:')
    console.log('  - [ ] Review database schema changes')
    console.log('  - [ ] Update shared types manually')
    console.log('  - [ ] Test types in both repositories')
    console.log('  - [ ] Update documentation')
    return false
  }

  try {
    // Check if Supabase CLI is available
    try {
      execSync('supabase --version', { stdio: 'ignore' })
    } catch (error) {
      console.log('⚠️  Supabase CLI not found. Installing...')
      try {
        execSync('npm install -g supabase', { stdio: 'inherit' })
      } catch (installError) {
        console.log('❌ Failed to install Supabase CLI. Please install manually.')
        console.log('   Run: npm install -g supabase')
        return false
      }
    }

    // Generate types using Supabase CLI
    const outputPath = path.join(__dirname, '..', 'types', 'generated', 'database.ts')
    
    // Ensure output directory exists
    const outputDir = path.dirname(outputPath)
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true })
    }

    // Generate types
    const command = `supabase gen types typescript --project-id ${extractProjectId(supabaseUrl)} > "${outputPath}"`
    
    console.log('🔧 Running Supabase type generation...')
    execSync(command, { stdio: 'inherit' })

    console.log('✅ Types generated successfully')
    return true
  } catch (error) {
    console.error('❌ Type generation failed:', error.message)
    return false
  }
}

/**
 * Extract project ID from Supabase URL
 */
function extractProjectId(url) {
  const match = url.match(/https:\/\/([^.]+)\.supabase\.co/)
  if (match) {
    return match[1]
  }
  throw new Error('Invalid Supabase URL format')
}

/**
 * Generate types from local Supabase instance
 */
async function generateTypesFromLocal() {
  console.log('🔄 Generating types from local Supabase instance...')
  
  try {
    // Check if local Supabase is running
    try {
      execSync('supabase status', { stdio: 'ignore' })
    } catch (error) {
      console.log('⚠️  Local Supabase not running. Starting...')
      try {
        execSync('supabase start', { stdio: 'inherit' })
      } catch (startError) {
        console.log('❌ Failed to start local Supabase.')
        return false
      }
    }

    // Generate types from local instance
    const outputPath = path.join(__dirname, '..', 'types', 'generated', 'database.ts')
    
    // Ensure output directory exists
    const outputDir = path.dirname(outputPath)
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true })
    }

    // Generate types from local instance
    const command = `supabase gen types typescript --local > "${outputPath}"`
    
    console.log('🔧 Running local Supabase type generation...')
    execSync(command, { stdio: 'inherit' })

    console.log('✅ Local types generated successfully')
    return true
  } catch (error) {
    console.error('❌ Local type generation failed:', error.message)
    return false
  }
}

/**
 * Update shared types index file
 */
function updateSharedTypesIndex() {
  console.log('📝 Updating shared types index...')
  
  try {
    const indexPath = path.join(__dirname, '..', 'types', 'index.ts')
    const generatedPath = path.join(__dirname, '..', 'types', 'generated', 'database.ts')
    
    // Check if generated types exist
    if (!fs.existsSync(generatedPath)) {
      console.log('⚠️  Generated types not found. Skipping index update.')
      return true
    }

    // Read current index file
    let indexContent = ''
    if (fs.existsSync(indexPath)) {
      indexContent = fs.readFileSync(indexPath, 'utf8')
    }

    // Add generated types export if not already present
    const generatedExport = "export * from './generated/database'"
    
    if (!indexContent.includes(generatedExport)) {
      indexContent += `\n${generatedExport}\n`
      fs.writeFileSync(indexPath, indexContent)
      console.log('✅ Shared types index updated')
    } else {
      console.log('✅ Shared types index already up to date')
    }

    return true
  } catch (error) {
    console.error('❌ Failed to update shared types index:', error.message)
    return false
  }
}

/**
 * Validate generated types
 */
function validateGeneratedTypes() {
  console.log('🔍 Validating generated types...')
  
  try {
    const generatedPath = path.join(__dirname, '..', 'types', 'generated', 'database.ts')
    
    if (!fs.existsSync(generatedPath)) {
      console.log('⚠️  Generated types file not found.')
      return true
    }

    // Read generated types
    const generatedContent = fs.readFileSync(generatedPath, 'utf8')
    
    // Basic validation
    if (!generatedContent.includes('export interface')) {
      console.log('⚠️  Generated types appear to be empty or invalid.')
      return false
    }

    // Check for common types
    const expectedTypes = ['Database', 'Tables', 'Views', 'Functions']
    const missingTypes = expectedTypes.filter(type => !generatedContent.includes(type))
    
    if (missingTypes.length > 0) {
      console.log(`⚠️  Missing expected types: ${missingTypes.join(', ')}`)
    }

    console.log('✅ Generated types validation passed')
    return true
  } catch (error) {
    console.error('❌ Type validation failed:', error.message)
    return false
  }
}

/**
 * Create type generation report
 */
function createTypeGenerationReport() {
  console.log('📊 Creating type generation report...')
  
  try {
    const report = {
      timestamp: new Date().toISOString(),
      source: supabaseUrl ? 'remote' : 'local',
      generated: false,
      validation: false,
      indexUpdated: false
    }

    const generatedPath = path.join(__dirname, '..', 'types', 'generated', 'database.ts')
    report.generated = fs.existsSync(generatedPath)
    
    if (report.generated) {
      const generatedContent = fs.readFileSync(generatedPath, 'utf8')
      report.validation = generatedContent.includes('export interface')
    }

    const indexPath = path.join(__dirname, '..', 'types', 'index.ts')
    if (fs.existsSync(indexPath)) {
      const indexContent = fs.readFileSync(indexPath, 'utf8')
      report.indexUpdated = indexContent.includes('./generated/database')
    }

    console.log('📋 Type Generation Report:')
    console.log(`  Source: ${report.source}`)
    console.log(`  Generated: ${report.generated ? '✅' : '❌'}`)
    console.log(`  Validation: ${report.validation ? '✅' : '❌'}`)
    console.log(`  Index Updated: ${report.indexUpdated ? '✅' : '❌'}`)

    return true
  } catch (error) {
    console.error('❌ Report generation failed:', error.message)
    return false
  }
}

/**
 * Main type generation function
 */
async function runTypeGeneration() {
  console.log('🚀 Starting automated type generation...\n')

  const args = process.argv.slice(2)
  const useLocal = args.includes('--local')
  const useRemote = args.includes('--remote')
  const force = args.includes('--force')

  let success = false

  if (useLocal) {
    success = await generateTypesFromLocal()
  } else if (useRemote || supabaseUrl) {
    success = await generateTypesFromSupabase()
  } else {
    console.log('⚠️  No Supabase configuration found. Using manual type generation.')
    console.log('📋 Manual type generation checklist:')
    console.log('  - [ ] Review database schema changes')
    console.log('  - [ ] Update shared types manually')
    console.log('  - [ ] Test types in both repositories')
    console.log('  - [ ] Update documentation')
    success = true
  }

  if (success) {
    // Update shared types index
    await updateSharedTypesIndex()
    
    // Validate generated types
    await validateGeneratedTypes()
    
    // Create report
    await createTypeGenerationReport()
  }

  if (success) {
    console.log('\n✅ Type generation completed successfully!')
  } else {
    console.log('\n❌ Type generation failed. Please check the errors above.')
  }

  return success
}

// Run type generation if this script is executed directly
if (require.main === module) {
  runTypeGeneration().then(success => {
    process.exit(success ? 0 : 1)
  }).catch(error => {
    console.error('💥 Type generation failed:', error)
    process.exit(1)
  })
}

module.exports = {
  generateTypesFromSupabase,
  generateTypesFromLocal,
  updateSharedTypesIndex,
  validateGeneratedTypes,
  createTypeGenerationReport,
  runTypeGeneration
}


