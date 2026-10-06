import test from 'node:test';
import assert from 'node:assert/strict';
import {PDFParse} from 'pdf-parse';
import {demoCourse,getTopics,makeCourseFromText} from '../js/sources.js';
import {buildQuestions,scoreQuiz} from '../js/quiz.js';

function makePdf(text){
 const stream=`BT /F1 12 Tf 20 200 Td (${text}) Tj ET`,objects=[
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 400 300] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
 ];let content='%PDF-1.4\n';const offsets=[0];
 objects.forEach((object,i)=>{offsets.push(Buffer.byteLength(content,'latin1'));content+=`${i+1} 0 obj\n${object}\nendobj\n`;});
 const xref=Buffer.byteLength(content,'latin1');content+='xref\n0 6\n0000000000 65535 f \n';
 for(const offset of offsets.slice(1))content+=`${String(offset).padStart(10,'0')} 00000 n \n`;
 content+=`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
 return Buffer.from(content,'latin1');
}

test('demo chapter quiz offers at least 25 distinct source-based questions',()=>{
 const topic=getTopics(demoCourse)[0],questions=buildQuestions(topic,25);
 assert.equal(questions.length,25);
 assert.equal(new Set(questions.map(q=>q.q)).size,25);
 assert.ok(questions.every(q=>q.options.length>=2&&q.answer>=0&&q.answer<q.options.length));
});

test('PDF extraction returns embedded page text',async()=>{
 const parser=new PDFParse({data:makePdf('PDF extraction sample contains readable source text for student learning.')});
 try{const result=await parser.getText();assert.match(result.text,/PDF extraction sample contains readable source text/);}
 finally{await parser.destroy();}
});

test('a failed attempt reports missed questions and cannot meet the pass mark',()=>{
 const qs=buildQuestions(getTopics(demoCourse)[0],25).slice(0,3),result=scoreQuiz(qs,{0:1,1:1,2:1});
 assert.equal(result.correct,0);
 assert.equal(result.percent,0);
 assert.equal(result.missed.length,3);
});

test('a source outline groups numbered topics beneath a chapter',()=>{
 const course=makeCourseFromText('Biology notes','Chapter 1 — Cell Structure\n1.1 Cell Membrane\nThe cell membrane controls movement into and out of the cell.\n1.2 Nucleus\nThe nucleus contains genetic material for cell activity.');
 assert.equal(course.chapters.length,1);
 assert.equal(course.chapters[0].title,'Cell Structure');
 assert.deepEqual(course.chapters[0].topics.map(topic=>topic.title),['Cell Structure']);
 assert.match(course.chapters[0].topics[0].chapterContent,/Cell Membrane/);
 assert.match(course.chapters[0].topics[0].chapterContent,/Nucleus/);
});

test('user chapter quiz reaches the selected minimum using chapter material',()=>{
 const course=makeCourseFromText('Network notes','What is a computer network? A network connects devices so they exchange information and share resources.');
 const topic={...getTopics(course)[0],sourceType:'User source'};
 assert.equal(buildQuestions(topic,25,'Hard').length,25);
});
