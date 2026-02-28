import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'duck_responses.json');

// Ensure data directory exists
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// Read responses from file
function readResponses(): Record<string, number> {
  ensureDataDir();
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading responses:', error);
  }
  return {};
}

// Write responses to file
function writeResponses(responses: Record<string, number>): void {
  ensureDataDir();
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(responses, null, 2));
  } catch (error) {
    console.error('Error writing responses:', error);
  }
}

// Sanitize input to prevent injection
function sanitizeInput(input: string): string {
  let sanitized = input.trim();
  
  // Remove leading/trailing whitespace and limit length
  sanitized = sanitized.substring(0, 50);
  
  // Remove any non-alphanumeric characters except spaces
  sanitized = sanitized.replace(/[^a-zA-Z0-9\s]/g, '');
  
  // Convert to lowercase and trim
  sanitized = sanitized.toLowerCase().trim();
  
  return sanitized;
}

export async function saveResponse(word: string): Promise<{ success: boolean; message: string }> {
  try {
    const sanitizedWord = sanitizeInput(word);
    
    if (!sanitizedWord || sanitizedWord.length === 0) {
      return { success: false, message: 'Invalid word provided' };
    }
    
    const responses = readResponses();
    responses[sanitizedWord] = (responses[sanitizedWord] || 0) + 1;
    writeResponses(responses);
    
    return { success: true, message: 'Response saved successfully' };
  } catch (error) {
    console.error('Error saving response:', error);
    return { success: false, message: 'Failed to save response' };
  }
}

export async function getAllResponses(): Promise<Array<{ word: string; count: number }>> {
  try {
    const responses = readResponses();
    const results = Object.entries(responses)
      .map(([word, count]) => ({ word, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 100);
    return results;
  } catch (error) {
    console.error('Error fetching responses:', error);
    return [];
  }
}

export async function getTotalResponses(): Promise<number> {
  try {
    const responses = readResponses();
    return Object.values(responses).reduce((sum, count) => sum + count, 0);
  } catch (error) {
    console.error('Error counting responses:', error);
    return 0;
  }
}
