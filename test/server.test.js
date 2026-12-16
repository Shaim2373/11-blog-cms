const test=require('node:test'),assert=require('node:assert/strict');const {validate}=require('../server');
test('valid record is accepted',()=>assert.equal(validate({"title":"sample","summary":"sample","status":"sample"}),null));
test('missing required fields are rejected',()=>assert.match(validate({}),/Missing field/));
test('unknown fields are rejected',()=>assert.match(validate({unexpected:true}),/Unknown field/));
test('empty strings are rejected',()=>assert.match(validate({"title":''},true),/cannot be empty/));
