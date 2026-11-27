migrate(
  (app) => {
    const collection = new Collection({
      name: 'leads_firmeza',
      type: 'base',
      listRule: '', // leitura para verificação e contagem
      viewRule: '',
      createRule: '', // público para interessadas enviarem o formulário
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'nome', type: 'text', required: true },
        { name: 'whatsapp', type: 'text', required: true },
        { name: 'email', type: 'email', required: true },
        {
          name: 'fase',
          type: 'select',
          required: true,
          values: ['prevencao', 'alerta', 'consolidacao', 'transformacao'],
          maxSelect: 1,
        },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
      indexes: ['CREATE INDEX idx_leads_firmeza_created ON leads_firmeza (created DESC)'],
    })
    app.save(collection)
  },
  (app) => {
    try {
      const collection = app.findCollectionByNameOrId('leads_firmeza')
      app.delete(collection)
    } catch (_) {}
  },
)
