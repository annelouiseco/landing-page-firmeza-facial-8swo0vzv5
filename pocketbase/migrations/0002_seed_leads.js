migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId('leads_firmeza')

    // Seed de demonstração inicial para validar funcionamento do banco
    const seedLeads = [
      {
        nome: 'Juliana Mendes',
        whatsapp: '(11) 98765-4321',
        email: 'juliana.mendes@exemplo.com',
        fase: 'alerta',
      },
      {
        nome: 'Carla Silveira',
        whatsapp: '(21) 99876-5432',
        email: 'carla.silveira@exemplo.com',
        fase: 'consolidacao',
      },
    ]

    for (const item of seedLeads) {
      try {
        const existing = app.findFirstRecordByFilter('leads_firmeza', `email = '${item.email}'`)
        if (existing) continue
      } catch (_) {}

      const record = new Record(collection)
      record.set('nome', item.nome)
      record.set('whatsapp', item.whatsapp)
      record.set('email', item.email)
      record.set('fase', item.fase)
      app.save(record)
    }
  },
  (app) => {
    try {
      const rec1 = app.findFirstRecordByFilter(
        'leads_firmeza',
        "email = 'juliana.mendes@exemplo.com'",
      )
      if (rec1) app.delete(rec1)
    } catch (_) {}
    try {
      const rec2 = app.findFirstRecordByFilter(
        'leads_firmeza',
        "email = 'carla.silveira@exemplo.com'",
      )
      if (rec2) app.delete(rec2)
    } catch (_) {}
  },
)
