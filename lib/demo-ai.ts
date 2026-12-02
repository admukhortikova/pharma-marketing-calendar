const notice = 'Демонстрационный пример: модель не вызывалась и платные запросы не выполнялись.';

type DemoCampaign = { start_date?: string };

export function demoResponse(action: string, campaign?: DemoCampaign) {
  switch (action) {
    case 'analyze_risks':
      return {
        mode: 'demo', notice,
        result: {
          risks: [{
            title: 'Демо: пример операционного риска',
            severity: 'Low',
            description: 'Учебный пример для демонстрации интерфейса, без анализа кампании.',
            mitigation: 'Демо: сверить сроки и ресурсы с ответственным сотрудником.',
          }],
          launch_window: 'Демо: окно запуска не рассчитывалось.',
          conflicts_warning: 'Демо: фактические конфликты ресурсов не анализировались.',
        },
      };
    case 'recommend':
      return {
        mode: 'demo', notice,
        result: {
          recommendations: [{
            category: 'Сроки',
            title: 'Демо: проверить календарь',
            description: 'Учебный пример, не основанный на анализе данных кампании.',
            impact: 'Low',
          }],
          brief_template: 'Демонстрационный бриф: это пример текста для интерфейса. Реальные рекомендации не рассчитывались.',
        },
      };
    case 'detect_conflicts':
      return {
        mode: 'demo', notice,
        result: {
          conflicts: [],
          optimization_tips: ['Демо: автоматическая проверка конфликтов отключена.'],
        },
      };
    case 'generate_checklist': {
      const start = typeof campaign?.start_date === 'string'
        ? new Date(campaign.start_date) : new Date();
      const validStart = Number.isNaN(start.getTime()) ? new Date() : start;
      const due = new Date(validStart.getTime() - 14 * 86400000)
        .toISOString().slice(0, 10);
      return {
        mode: 'demo', notice,
        result: {
          checklist: [{
            id: 'cl-demo-1',
            title: 'Демо: проверить материалы',
            category: 'Материалы',
            done: false,
            due_date: due,
            assigned_to: 'Менеджер (демо)',
          }],
        },
      };
    }
    default:
      throw new Error('Unsupported demonstration action');
  }
}
