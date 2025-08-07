import { PrismaClient, UserRole, MovementType, OrderStatus, PayableStatus, ReceivableStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Limpar dados existentes
  console.log('🧹 Limpando dados existentes...');
  await prisma.auditLog.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.movement.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.receivable.deleteMany();
  await prisma.payable.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.user.deleteMany();

  // Criar usuários
  console.log('👥 Criando usuários...');
  const hashedPassword = await bcrypt.hash('123456', 12);

  const adminUser = await prisma.user.create({
    data: {
      name: 'Administrador',
      email: 'admin@siscont.com',
      password: hashedPassword,
      role: UserRole.ADMIN,
      active: true,
    },
  });

  const managerUser = await prisma.user.create({
    data: {
      name: 'Gerente',
      email: 'gerente@siscont.com',
      password: hashedPassword,
      role: UserRole.MANAGER,
      active: true,
    },
  });

  const financialUser = await prisma.user.create({
    data: {
      name: 'Financeiro',
      email: 'financeiro@siscont.com',
      password: hashedPassword,
      role: UserRole.FINANCIAL,
      active: true,
    },
  });

  const salesUser = await prisma.user.create({
    data: {
      name: 'Vendedor',
      email: 'vendedor@siscont.com',
      password: hashedPassword,
      role: UserRole.SALES,
      active: true,
    },
  });

  // Criar tags
  console.log('🏷️ Criando tags...');
  const tags = [
    { name: 'Cachorro', color: '#3B82F6' },
    { name: 'Gato', color: '#EF4444' },
    { name: 'Passarinho', color: '#10B981' },
    { name: 'Peixe', color: '#06B6D4' },
    { name: 'Premium', color: '#F59E0B' },
    { name: 'Natural', color: '#8B5CF6' },
    { name: 'Medicamentoso', color: '#DC2626' },
    { name: 'Filhote', color: '#EC4899' },
    { name: 'Adulto', color: '#6B7280' },
    { name: 'Sênior', color: '#374151' },
  ];

  const createdTags = [];
  for (const tag of tags) {
    const createdTag = await prisma.tag.create({
      data: tag,
    });
    createdTags.push(createdTag);
  }

  // Criar categorias hierárquicas para pet shop
  console.log('📂 Criando categorias hierárquicas...');
  
  // Categorias principais
  const racoesCategory = await prisma.category.create({
    data: {
      name: 'Rações',
      description: 'Alimentos para pets',
      sortOrder: 1,
      createdBy: adminUser.id,
      updatedBy: adminUser.id,
    },
  });

  const medicamentosCategory = await prisma.category.create({
    data: {
      name: 'Medicamentos',
      description: 'Medicamentos e suplementos para pets',
      sortOrder: 2,
      createdBy: adminUser.id,
      updatedBy: adminUser.id,
    },
  });

  const acessoriosCategory = await prisma.category.create({
    data: {
      name: 'Acessórios',
      description: 'Acessórios para pets',
      sortOrder: 3,
      createdBy: adminUser.id,
      updatedBy: adminUser.id,
    },
  });

  const higieneCategory = await prisma.category.create({
    data: {
      name: 'Higiene',
      description: 'Produtos de higiene para pets',
      sortOrder: 4,
      createdBy: adminUser.id,
      updatedBy: adminUser.id,
    },
  });

  // Subcategorias de Rações
  const subcategoriasRacoes = [
    { name: 'Ração Seca', description: 'Rações secas para pets', sortOrder: 1 },
    { name: 'Ração Natural', description: 'Rações naturais e orgânicas', sortOrder: 2 },
    { name: 'Ração Úmida', description: 'Rações úmidas e patês', sortOrder: 3 },
    { name: 'Ração Medicamentosa', description: 'Rações com medicamentos', sortOrder: 4 },
  ];

  const createdSubcategoriasRacoes = [];
  for (const subcat of subcategoriasRacoes) {
    const subcategory = await prisma.category.create({
      data: {
        ...subcat,
        parentId: racoesCategory.id,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });
    createdSubcategoriasRacoes.push(subcategory);
  }

  // Subcategorias de Medicamentos
  const subcategoriasMedicamentos = [
    { name: 'Antipulgas e Carrapatos', description: 'Produtos contra parasitas', sortOrder: 1 },
    { name: 'Vermífugos', description: 'Medicamentos contra vermes', sortOrder: 2 },
    { name: 'Vitaminas e Suplementos', description: 'Vitaminas e suplementos nutricionais', sortOrder: 3 },
    { name: 'Probióticos', description: 'Probióticos para saúde intestinal', sortOrder: 4 },
    { name: 'Anti-inflamatórios', description: 'Medicamentos anti-inflamatórios', sortOrder: 5 },
    { name: 'Antibióticos', description: 'Antibióticos para pets', sortOrder: 6 },
    { name: 'Antieméticos', description: 'Medicamentos contra vômito', sortOrder: 7 },
  ];

  const createdSubcategoriasMedicamentos = [];
  for (const subcat of subcategoriasMedicamentos) {
    const subcategory = await prisma.category.create({
      data: {
        ...subcat,
        parentId: medicamentosCategory.id,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });
    createdSubcategoriasMedicamentos.push(subcategory);
  }

  // Subcategorias de Acessórios
  const subcategoriasAcessorios = [
    { name: 'Coleiras e Guias', description: 'Coleiras, guias e peitorais', sortOrder: 1 },
    { name: 'Brinquedos', description: 'Brinquedos para pets', sortOrder: 2 },
    { name: 'Camas e Casinhas', description: 'Camas, casinhas e caminhas', sortOrder: 3 },
    { name: 'Roupas', description: 'Roupas para pets', sortOrder: 4 },
  ];

  const createdSubcategoriasAcessorios = [];
  for (const subcat of subcategoriasAcessorios) {
    const subcategory = await prisma.category.create({
      data: {
        ...subcat,
        parentId: acessoriosCategory.id,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });
    createdSubcategoriasAcessorios.push(subcategory);
  }

  // Subcategorias de Higiene
  const subcategoriasHigiene = [
    { name: 'Shampoos', description: 'Shampoos para pets', sortOrder: 1 },
    { name: 'Escovas e Pentes', description: 'Escovas e pentes para pets', sortOrder: 2 },
    { name: 'Perfumes', description: 'Perfumes para pets', sortOrder: 3 },
    { name: 'Produtos de Limpeza', description: 'Produtos para limpeza de pets', sortOrder: 4 },
  ];

  const createdSubcategoriasHigiene = [];
  for (const subcat of subcategoriasHigiene) {
    const subcategory = await prisma.category.create({
      data: {
        ...subcat,
        parentId: higieneCategory.id,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });
    createdSubcategoriasHigiene.push(subcategory);
  }

  // Array com todas as categorias para usar nos produtos
  const allCategories = [
    racoesCategory,
    medicamentosCategory,
    acessoriosCategory,
    higieneCategory,
    ...createdSubcategoriasRacoes,
    ...createdSubcategoriasMedicamentos,
    ...createdSubcategoriasAcessorios,
    ...createdSubcategoriasHigiene,
  ];

  // Criar produtos de pet shop
  console.log('📦 Criando produtos de pet shop...');
  const produtos = [
    {
      code: 'RACAO001',
      name: 'Ração Premium para Cachorro Adulto',
      description: 'Ração premium para cachorros adultos, 15kg',
      price: 89.90,
      cost: 65.00,
      stock: 25,
      minStock: 10,
      maxStock: 100,
      categoryId: createdSubcategoriasRacoes[0].id, // Ração Seca
      tagIds: [createdTags[0].id, createdTags[4].id, createdTags[8].id], // Cachorro, Premium, Adulto
    },
    {
      code: 'RACAO002',
      name: 'Ração Natural para Gato Filhote',
      description: 'Ração natural para gatos filhotes, 2kg',
      price: 45.90,
      cost: 35.00,
      stock: 30,
      minStock: 15,
      maxStock: 80,
      categoryId: createdSubcategoriasRacoes[1].id, // Ração Natural
      tagIds: [createdTags[1].id, createdTags[5].id, createdTags[7].id], // Gato, Natural, Filhote
    },
    {
      code: 'RACAO003',
      name: 'Ração Úmida para Cachorro Sênior',
      description: 'Ração úmida especial para cachorros seniores, 400g',
      price: 12.90,
      cost: 8.50,
      stock: 40,
      minStock: 20,
      maxStock: 150,
      categoryId: createdSubcategoriasRacoes[2].id, // Ração Úmida
      tagIds: [createdTags[0].id, createdTags[9].id], // Cachorro, Sênior
    },
    {
      code: 'MED001',
      name: 'Antipulgas Frontline Plus',
      description: 'Antipulgas e carrapatos para cães, 3 doses',
      price: 75.90,
      cost: 55.00,
      stock: 20,
      minStock: 8,
      maxStock: 60,
      categoryId: createdSubcategoriasMedicamentos[0].id, // Antipulgas
      tagIds: [createdTags[0].id, createdTags[6].id], // Cachorro, Medicamentoso
    },
    {
      code: 'MED002',
      name: 'Vermífugo Drontal',
      description: 'Vermífugo para cães e gatos, 2 comprimidos',
      price: 35.90,
      cost: 25.00,
      stock: 35,
      minStock: 15,
      maxStock: 100,
      categoryId: createdSubcategoriasMedicamentos[1].id, // Vermífugos
      tagIds: [createdTags[0].id, createdTags[1].id, createdTags[6].id], // Cachorro, Gato, Medicamentoso
    },
    {
      code: 'MED003',
      name: 'Vitamina C para Aves',
      description: 'Vitamina C para pássaros, 30ml',
      price: 28.90,
      cost: 20.00,
      stock: 15,
      minStock: 5,
      maxStock: 50,
      categoryId: createdSubcategoriasMedicamentos[2].id, // Vitaminas
      tagIds: [createdTags[2].id], // Passarinho
    },
    {
      code: 'ACESS001',
      name: 'Coleira com Guia',
      description: 'Coleira com guia para cães, tamanho M',
      price: 45.90,
      cost: 30.00,
      stock: 18,
      minStock: 8,
      maxStock: 40,
      categoryId: createdSubcategoriasAcessorios[0].id, // Coleiras
      tagIds: [createdTags[0].id], // Cachorro
    },
    {
      code: 'ACESS002',
      name: 'Brinquedo para Gatos',
      description: 'Brinquedo interativo para gatos',
      price: 22.90,
      cost: 15.00,
      stock: 25,
      minStock: 10,
      maxStock: 60,
      categoryId: createdSubcategoriasAcessorios[1].id, // Brinquedos
      tagIds: [createdTags[1].id], // Gato
    },
    {
      code: 'HIGIENE001',
      name: 'Shampoo para Cachorro',
      description: 'Shampoo especial para cães, 500ml',
      price: 32.90,
      cost: 22.00,
      stock: 22,
      minStock: 10,
      maxStock: 50,
      categoryId: createdSubcategoriasHigiene[0].id, // Shampoos
      tagIds: [createdTags[0].id], // Cachorro
    },
    {
      code: 'HIGIENE002',
      name: 'Escova para Gatos',
      description: 'Escova especial para gatos de pelo longo',
      price: 18.90,
      cost: 12.00,
      stock: 30,
      minStock: 15,
      maxStock: 80,
      categoryId: createdSubcategoriasHigiene[1].id, // Escovas
      tagIds: [createdTags[1].id], // Gato
    },
  ];

  const createdProducts = [];
  for (const produto of produtos) {
    const { tagIds, ...productData } = produto;
    
    const product = await prisma.product.create({
      data: {
        ...productData,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });
    
    // Criar relacionamentos com tags
    if (tagIds && tagIds.length > 0) {
      for (const tagId of tagIds) {
        await prisma.productTag.create({
          data: {
            productId: product.id,
            tagId: tagId,
          },
        });
      }
    }
    
    createdProducts.push(product);
  }

  // Criar clientes
  console.log('👤 Criando clientes...');
  const clientes = [
    {
      name: 'João Silva',
      email: 'joao.silva@email.com',
      phone: '(11) 99999-1111',
      document: '123.456.789-00',
      address: 'Rua das Flores, 123',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01234-567',
    },
    {
      name: 'Maria Santos',
      email: 'maria.santos@email.com',
      phone: '(11) 99999-2222',
      document: '987.654.321-00',
      address: 'Av. Paulista, 456',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01310-100',
    },
    {
      name: 'Pedro Oliveira',
      email: 'pedro.oliveira@email.com',
      phone: '(11) 99999-3333',
      document: '456.789.123-00',
      address: 'Rua Augusta, 789',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01412-000',
    },
  ];

  const createdCustomers = [];
  for (const cliente of clientes) {
    const customer = await prisma.customer.create({
      data: {
        ...cliente,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });
    createdCustomers.push(customer);
  }

  // Criar fornecedores
  console.log('🏢 Criando fornecedores...');
  const fornecedores = [
    {
      name: 'Distribuidora Tech Ltda',
      email: 'contato@techdist.com',
      phone: '(11) 3333-4444',
      document: '12.345.678/0001-90',
      address: 'Rua da Indústria, 100',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '04567-890',
    },
    {
      name: 'Importadora Global',
      email: 'vendas@globalimport.com',
      phone: '(11) 4444-5555',
      document: '98.765.432/0001-10',
      address: 'Av. Comercial, 200',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '04678-901',
    },
    {
      name: 'Fábrica Nacional',
      email: 'compras@fabricanacional.com',
      phone: '(11) 5555-6666',
      document: '11.222.333/0001-44',
      address: 'Rua Industrial, 300',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '04789-012',
    },
  ];

  const createdSuppliers = [];
  for (const fornecedor of fornecedores) {
    const supplier = await prisma.supplier.create({
      data: {
        ...fornecedor,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });
    createdSuppliers.push(supplier);
  }

  // Criar movimentações de estoque
  console.log('📊 Criando movimentações de estoque...');
  const movimentacoes = [
    {
      type: MovementType.ENTRY,
      quantity: 20,
      productId: createdProducts[0].id,
      description: 'Entrada inicial de estoque',
      reference: 'ENT-001',
    },
    {
      type: MovementType.ENTRY,
      quantity: 15,
      productId: createdProducts[1].id,
      description: 'Entrada inicial de estoque',
      reference: 'ENT-002',
    },
    {
      type: MovementType.EXIT,
      quantity: 5,
      productId: createdProducts[0].id,
      description: 'Venda para cliente',
      reference: 'SAI-001',
    },
  ];

  for (const movimentacao of movimentacoes) {
    await prisma.movement.create({
      data: {
        ...movimentacao,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });
  }

  // Criar pedidos
  console.log('🛒 Criando pedidos...');
  const pedidos = [
    {
      number: 'PED-001',
      customerId: createdCustomers[0].id,
      status: OrderStatus.DELIVERED,
      total: 1949.98,
      discount: 0,
      notes: 'Pedido entregue com sucesso',
      items: [
        {
          productId: createdProducts[0].id,
          quantity: 1,
          price: 1899.99,
          total: 1899.99,
        },
        {
          productId: createdProducts[2].id,
          quantity: 1,
          price: 49.99,
          total: 49.99,
        },
      ],
    },
    {
      number: 'PED-002',
      customerId: createdCustomers[1].id,
      status: OrderStatus.CONFIRMED,
      total: 3549.98,
      discount: 100.00,
      notes: 'Pedido confirmado, aguardando preparação',
      items: [
        {
          productId: createdProducts[1].id,
          quantity: 1,
          price: 3499.99,
          total: 3499.99,
        },
        {
          productId: createdProducts[3].id,
          quantity: 2,
          price: 19.99,
          total: 39.98,
        },
      ],
    },
  ];

  for (const pedido of pedidos) {
    const { items, ...orderData } = pedido;
    const order = await prisma.order.create({
      data: {
        ...orderData,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });

    // Criar itens do pedido
    for (const item of items) {
      await prisma.orderItem.create({
        data: {
          orderId: order.id,
          ...item,
        },
      });
    }
  }

  // Criar contas a pagar
  console.log('💳 Criando contas a pagar...');
  const contasPagar = [
    {
      description: 'Fornecedor - Smartphones',
      amount: 15000.00,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias
      status: PayableStatus.PENDING,
      supplierId: createdSuppliers[0].id,
      category: 'Fornecedores',
      notes: 'Pagamento de smartphones',
    },
    {
      description: 'Aluguel do escritório',
      amount: 2500.00,
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 dias
      status: PayableStatus.PENDING,
      category: 'Despesas Operacionais',
      notes: 'Aluguel mensal',
    },
  ];

  for (const conta of contasPagar) {
    await prisma.payable.create({
      data: {
        ...conta,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });
  }

  // Criar contas a receber
  console.log('💰 Criando contas a receber...');
  const contasReceber = [
    {
      description: 'Venda - João Silva',
      amount: 1949.98,
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 dias
      status: ReceivableStatus.PENDING,
      customerId: createdCustomers[0].id,
      category: 'Vendas',
      notes: 'Venda de smartphone e mouse',
    },
    {
      description: 'Venda - Maria Santos',
      amount: 3549.98,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias
      status: ReceivableStatus.PENDING,
      customerId: createdCustomers[1].id,
      category: 'Vendas',
      notes: 'Venda de notebook e papel',
    },
  ];

  for (const conta of contasReceber) {
    await prisma.receivable.create({
      data: {
        ...conta,
        createdBy: adminUser.id,
        updatedBy: adminUser.id,
      },
    });
  }

  console.log('✅ Seed concluído com sucesso!');
  console.log('\n📋 Resumo dos dados criados:');
  console.log(`👥 Usuários: 4`);
  console.log(`📂 Categorias: 4 principais + subcategorias`);
  console.log(`📦 Produtos: ${createdProducts.length}`);
  console.log(`👤 Clientes: ${createdCustomers.length}`);
  console.log(`🏢 Fornecedores: ${createdSuppliers.length}`);
  console.log(`📊 Movimentações: ${movimentacoes.length}`);
  console.log(`🛒 Pedidos: ${pedidos.length}`);
  console.log(`💳 Contas a Pagar: ${contasPagar.length}`);
  console.log(`💰 Contas a Receber: ${contasReceber.length}`);

  console.log('\n🔑 Credenciais de acesso:');
  console.log('Admin: admin@siscont.com / 123456');
  console.log('Gerente: gerente@siscont.com / 123456');
  console.log('Financeiro: financeiro@siscont.com / 123456');
  console.log('Vendedor: vendedor@siscont.com / 123456');
}

main()
  .catch((e) => {
    console.error('❌ Erro durante o seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 