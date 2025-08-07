const crypto = require('crypto');

// Gera uma chave secreta aleatória de 64 bytes
const jwtSecret = crypto.randomBytes(64).toString('hex');

console.log('🔐 Chave JWT Secreta Gerada:');
console.log('='.repeat(50));
console.log(jwtSecret);
console.log('='.repeat(50));
console.log('\n📋 Copie esta chave e cole no arquivo .env na variável JWT_SECRET');
console.log('\n⚠️  IMPORTANTE:');
console.log('- Mantenha esta chave em segredo');
console.log('- Nunca compartilhe ou commite no Git');
console.log('- Use chaves diferentes para desenvolvimento e produção'); 