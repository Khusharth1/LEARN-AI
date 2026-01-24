const g="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";async function y({subject:r,difficulty:t,count:e,userProgress:s=null}){var o;const a="AIzaSyAvu0B27g94IY1_P_eY9T67-RBewbQrsqI",i=s?`User's weak areas: ${((o=s.weak_topics)==null?void 0:o.join(", "))||"None identified yet"}. Current performance level: ${s.average_score||"Unknown"}.`:"",n=`You are an expert computer science educator creating quiz questions for students.

SUBJECT: ${r}
DIFFICULTY: ${t}
COUNT: Exactly ${e} questions
${i}

Create ${e} COMPLETELY UNIQUE, high-quality multiple-choice questions that:
1. Test practical understanding, not just memorization
2. Include real-world applications and problem-solving
3. Cover different aspects of the subject (theory, implementation, debugging, optimization)
4. Are appropriate for ${t} level learners
5. Include detailed explanations with step-by-step reasoning
6. Reference legitimate educational sources when possible
7. ABSOLUTELY NO DUPLICATE OR SIMILAR QUESTIONS - each must be distinctly different
8. Cover diverse subtopics within ${r} to ensure variety

For coding questions:
- Include actual code snippets
- Test understanding of output, debugging, optimization
- Cover edge cases and common mistakes

For theoretical questions:
- Focus on WHY concepts work, not just WHAT they are
- Include practical applications
- Test critical thinking

Return EXACTLY this JSON format (no markdown, just pure JSON):
{
  "questions": [
    {
      "question": "Detailed question with context and requirements",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct_answer": 0,
      "explanation": "Comprehensive explanation with reasoning, examples, and key concepts",
      "source": {
        "title": "Authoritative textbook or course name",
        "url": "https://legitimate-educational-resource.com"
      },
      "difficulty_justification": "Why this fits ${t} level",
      "learning_objective": "What specific skill this tests",
      "tags": ["relevant", "topic", "tags"]
    }
  ]
}

CRITICAL UNIQUENESS REQUIREMENTS:
- Each question must be completely different from all others
- No two questions should test the same specific concept or code snippet
- Vary the question types: theoretical, practical, code analysis, debugging, algorithm design
- Use different programming constructs, algorithms, and examples
- If generating multiple algorithm questions, use different algorithms for each
- Ensure diverse subtopic coverage within ${subjects[selectedSubject].name}

Ensure questions are diverse, educational, and properly formatted. Return only the JSON object.`;try{const c=await fetch(`${g}?key=${a}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:n}]}],generationConfig:{temperature:.7,topK:40,topP:.95,maxOutputTokens:4e3}})});if(!c.ok)throw new Error(`Gemini API error: ${c.status} ${c.statusText}`);const d=await c.json();if(!d.candidates||!d.candidates[0]||!d.candidates[0].content)throw new Error("Invalid response format from Gemini API");let u=d.candidates[0].content.parts[0].text.trim();u.startsWith("```json")?u=u.replace(/^```json\n?/,"").replace(/\n?```$/,""):u.startsWith("```")&&(u=u.replace(/^```\n?/,"").replace(/\n?```$/,""));const l=JSON.parse(u);if(!l.questions||!Array.isArray(l.questions))throw new Error("Invalid question format in Gemini response");l.questions.length!==e&&console.warn(`Gemini generated ${l.questions.length} questions, expected ${e}`);const p=m(l.questions);if(p.length<l.questions.length&&console.warn(`Removed ${l.questions.length-p.length} duplicate questions`),p.length<Math.max(1,e*.8))throw new Error(`Too many duplicate questions detected. Got ${p.length} unique questions, expected ${e}`);return p}catch(c){return console.error("Gemini question generation failed:",c),null}}async function q({message:r,context:t,subject:e=null}){const s="AIzaSyAvu0B27g94IY1_P_eY9T67-RBewbQrsqI";let i=`You are an expert AI tutor specializing in computer science and programming.

Your teaching style:
- Clear, step-by-step explanations
- Use analogies and examples to clarify complex concepts
- Provide practical code examples when relevant
- Encourage critical thinking with follow-up questions
- Adapt complexity to the student's level

${e?`Current subject focus: ${e}`:""}

Guidelines:
- Be encouraging and supportive
- Explain not just WHAT but WHY and HOW
- Use proper formatting for code (use backticks)
- Include practical applications
- Suggest next steps for learning
- If you don't know something, be honest and suggest resources
- Keep responses educational and focused on learning`+`

`;t&&t.length>0&&(i+=`Previous conversation:
`,t.slice(-5).forEach(n=>{i+=`${n.role==="user"?"Student":"Tutor"}: ${n.message}
`}),i+=`
`),i+=`Student: ${r}
Tutor: `;try{const n=await fetch(`${g}?key=${s}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:i}]}],generationConfig:{temperature:.8,topK:40,topP:.95,maxOutputTokens:1500}})});if(!n.ok)throw new Error(`Gemini API error: ${n.status} ${n.statusText}`);const o=await n.json();if(!o.candidates||!o.candidates[0]||!o.candidates[0].content)throw new Error("Invalid response format from Gemini API");return o.candidates[0].content.parts[0].text.trim()}catch(n){return console.error("Gemini chat response failed:",n),null}}function w(){return!0}function m(r){const t=[],e=new Set,s=new Set;for(const a of r){const i=a.question.toLowerCase().replace(/[^a-z0-9]/g," ").replace(/\s+/g," ").trim();if(e.has(i)){console.log("Skipping duplicate question:",a.question.substring(0,50)+"...");continue}const o=h(i).sort().join("|");if(o&&s.has(o)){console.log("Skipping similar concept question:",a.question.substring(0,50)+"...");continue}e.add(i),o&&s.add(o),t.push(a)}return t}function h(r){const t=["time complexity","space complexity","big o","algorithm","data structure","array","linked list","stack","queue","tree","graph","hash table","sorting","searching","recursion","dynamic programming","greedy","binary search","quicksort","mergesort","heap","bst","inheritance","polymorphism","encapsulation","abstraction","constructor","destructor","virtual function","overloading","overriding","malloc","pointer","reference","memory","garbage collection","exception","thread","synchronization","deadlock","database","sql","transaction","normalization","testing","debugging","version control","design pattern"],e=[];for(const s of t)r.includes(s)&&e.push(s);return e}export{q as generateChatResponseWithGemini,y as generateQuestionsWithGemini,w as isGeminiConfigured};
//# sourceMappingURL=Gemini-3a3a8016.js.map
