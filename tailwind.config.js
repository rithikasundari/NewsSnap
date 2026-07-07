/**
 * Basic Extractive Text Summarization
 * 
 * 1. Split text into sentences.
 * 2. Calculate word frequencies (ignoring common stop words).
 * 3. Score each sentence based on the sum of word frequencies it contains.
 * 4. Return the top N highest-scoring sentences that fit into a 60-100 word limit.
 */

const STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'as', 'at', 
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'could', 'did', 
  'do', 'does', 'doing', 'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'has', 'have', 
  'having', 'he', 'he\'d', 'he\'ll', 'he\'s', 'her', 'here', 'here\'s', 'hers', 'herself', 'him', 'himself', 
  'his', 'how', 'how\'s', 'i', 'i\'d', 'i\'ll', 'i\'m', 'i\'ve', 'if', 'in', 'into', 'is', 'it', 'it\'s', 
  'its', 'itself', 'let\'s', 'me', 'more', 'most', 'my', 'myself', 'nor', 'of', 'on', 'once', 'only', 'or', 
  'other', 'ought', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'she', 'she\'d', 'she\'ll', 
  'she\'s', 'should', 'so', 'some', 'such', 'than', 'that', 'that\'s', 'the', 'their', 'theirs', 'them', 
  'themselves', 'then', 'there', 'there\'s', 'these', 'they', 'they\'d', 'they\'ll', 'they\'re', 'they\'ve', 
  'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'we', 'we\'d', 'we\'ll', 
  'we\'re', 'we\'ve', 'were', 'what', 'what\'s', 'when', 'when\'s', 'where', 'where\'s', 'which', 'while', 
  'who', 'who\'s', 'whom', 'why', 'why\'s', 'with', 'would', 'you', 'you\'d', 'you\'ll', 'you\'re', 
  'you\'ve', 'your', 'yours', 'yourself', 'yourselves'
]);

function extractSummary(text, maxWords = 100) {
  if (!text || text.trim().length === 0) return "";
  
  // 1. Split into sentences (basic regex for English sentences)
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  
  if (sentences.length <= 3) return text; // If already short, return it

  // 2. Calculate word frequencies
  const wordFrequencies = {};
  const words = text.toLowerCase().match(/\b\w+\b/g) || [];
  
  words.forEach(word => {
    if (!STOP_WORDS.has(word) && isNaN(word)) {
      wordFrequencies[word] = (wordFrequencies[word] || 0) + 1;
    }
  });
  
  // 3. Score sentences
  const sentenceScores = sentences.map((sentence, index) => {
    const sentenceWords = sentence.toLowerCase().match(/\b\w+\b/g) || [];
    let score = 0;
    sentenceWords.forEach(word => {
      if (wordFrequencies[word]) {
        score += wordFrequencies[word];
      }
    });
    // Normalize score by sentence length to avoid bias towards very long sentences
    score = sentenceWords.length > 0 ? score / sentenceWords.length : 0;
    // Slight boost to early sentences which usually contain the main idea
    score += (sentences.length - index) * 0.1; 
    return { sentence: sentence.trim(), score, index };
  });

  // 4. Sort by score descending and select top sentences
  sentenceScores.sort((a, b) => b.score - a.score);
  
  let summarySentences = [];
  let currentWordCount = 0;

  for (const item of sentenceScores) {
    const wordCount = item.sentence.split(/\s+/).length;
    if (currentWordCount + wordCount <= maxWords) {
      summarySentences.push(item);
      currentWordCount += wordCount;
    } else if (summarySentences.length === 0) {
       // If even the first sentence is too long, we just take it anyway.
       summarySentences.push(item);
       break;
    } else {
       break;
    }
  }

  // Sort back to original chronological order
  summarySentences.sort((a, b) => a.index - b.index);

  return summarySentences.map(s => s.sentence).join(' ');
}

module.exports = { extractSummary };
