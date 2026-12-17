const http = require('node:http');

const initialStudents = [
  { id: 'SV001', name: 'Nguyen Van A', age: 20, grade: 'K20' },
  { id: 'SV002', name: 'Tran Thi B', age: 21, grade: 'K20' },
  { id: 'SV003', name: 'Le Van C', age: 19, grade: 'K21' },
];

function createServer() {
  const students = new Map(initialStudents.map(student => [student.id, student]));

  return http.createServer(async (req, res) => {
    const send = (code, payload) => {
      res.writeHead(code, {
        'Content-Type': 'application/json; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-store',
        'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
      });
      res.end(JSON.stringify(payload));
    };
    const fail = (code, message) => send(code, { success: false, message });
    const { pathname, searchParams } = new URL(req.url, 'http://localhost');
    const collection = pathname === '/api/students';
    const item = /^\/api\/students\/(SV[0-9]{3,8})$/.exec(pathname);
    const id = item?.[1];

    if (req.method === 'GET') {
      if (collection) {
        return send(200, { success: true, data: [...students.values()], total: students.size });
      }
      if (id && students.has(id)) {
        return send(200, { success: true, data: students.get(id) });
      }
      if (pathname === '/api/search') {
        const keyword = (searchParams.get('q') || '').trim().toLowerCase();
        const data = [...students.values()].filter(student => student.name.toLowerCase().includes(keyword));
        return send(200, { success: true, data });
      }
    }

    if (req.method === 'DELETE' && id) {
      if (!students.delete(id)) return fail(404, 'Student not found');
      return send(200, { success: true, message: 'Student deleted' });
    }

    const create = req.method === 'POST' && collection;
    const update = req.method === 'PUT' && Boolean(id);
    if (!create && !update) return fail(404, 'Not found');
    if (update && !students.has(id)) return fail(404, 'Student not found');
    if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) {
      return fail(415, 'Content-Type must be application/json');
    }

    let body;
    try {
      const chunks = [];
      let size = 0;
      // Continue consuming an oversized body so the client can receive the JSON error.
      for await (const chunk of req) {
        size += chunk.length;
        if (size <= 16384) chunks.push(chunk);
      }
      if (size > 16384) return fail(413, 'Body too large');
      body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
      return fail(400, 'Invalid JSON');
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return fail(400, 'Expected a JSON object');
    }
    const { name, age, grade } = body;
    const studentId = create ? body.id : id;
    const fields = create ? ['id', 'name', 'age', 'grade'] : ['name', 'age', 'grade'];
    if (Object.keys(body).some(field => !fields.includes(field))
        || typeof studentId !== 'string' || !/^SV[0-9]{3,8}$/.test(studentId)
        || typeof name !== 'string' || !name.trim() || name.length > 100
        || typeof grade !== 'string' || !grade.trim() || grade.length > 24
        || !Number.isInteger(age) || age < 1 || age > 130) {
      return fail(400, 'Invalid student record');
    }
    if (create && students.has(studentId)) return fail(409, 'Student already exists');
    if (update && !students.has(id)) return fail(404, 'Student not found');
    const record = { id: studentId, name: name.trim(), age, grade: grade.trim() };
    students.set(studentId, record);
    return send(create ? 201 : 200, { success: true, data: record });
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(Number(process.env.PORT || 3000), '127.0.0.1', () => {
    console.log(`Student API listening on 127.0.0.1:${server.address().port}`);
  });
}

module.exports = { createServer };
