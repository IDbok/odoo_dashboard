import { Injectable } from '@angular/core';
import { Order } from './orders.types';

const MOCK_ORDERS: Order[] = [
  { id: 1, number: "WH/OUT/00001", customerName: "ООО Ромашка", amountTotal: 15230.50, createdAt: "2025-11-20T10:15:00", status: "shipped", lines: [ { sequence: 1, productName: "Стеллаж металлический складской", quantity: 10 }, { sequence: 2, productName: "Шкаф металлический для документов", quantity: 5 } ] },
  { id: 2, number: "WH/OUT/00002", customerName: "ИП Васильев", amountTotal: 8730.00, createdAt: "2025-11-21T09:05:30", status: "in_production", productionStage: "Сборка", lines: [ { sequence: 1, productName: "Верстак металлический", quantity: 3 }, { sequence: 2, productName: "Стол металлический рабочий", quantity: 12 } ] },
  { id: 3, number: "WH/OUT/00003", customerName: "ООО ТехноМаркет", amountTotal: 42150.99, createdAt: "2025-11-21T14:22:10", status: "in_production", productionStage: "Покраска", lines: [ { sequence: 1, productName: "Шкаф раздевальный 3-секционный", quantity: 25 }, { sequence: 2, productName: "Стеллаж усиленный", quantity: 15 } ] },
  { id: 4, number: "WH/OUT/00004", customerName: "Магазин «Продукты у дома»", amountTotal: 6230.75, createdAt: "2025-11-22T08:45:00", status: "new", lines: [ { sequence: 1, productName: "Стеллаж торговый пристенный", quantity: 15 }, { sequence: 2, productName: "Стойка под кассовый аппарат", quantity: 10 } ] },
  { id: 5, number: "WH/OUT/00005", customerName: "ООО СервисПлюс", amountTotal: 19800.00, createdAt: "2025-11-22T16:10:45", status: "cancelled", lines: [ { sequence: 1, productName: "Стол для сервера", quantity: 6 }, { sequence: 2, productName: "Стойка для оборудования 19\"", quantity: 10 } ] },
  { id: 6, number: "WH/OUT/00006", customerName: "АО \"ПромСнаб\"", amountTotal: 23450.00, createdAt: "2025-11-23T10:00:00", status: "new", lines: [ { sequence: 1, productName: "Шкаф инструментальный", quantity: 7 }, { sequence: 2, productName: "Тележка платформенная", quantity: 15 } ] },
  { id: 7, number: "WH/OUT/00007", customerName: "ИП Петров", amountTotal: 11200.50, createdAt: "2025-11-23T12:30:00", status: "shipped", lines: [ { sequence: 1, productName: "Стеллаж архивный", quantity: 20 } ] },
  { id: 8, number: "WH/OUT/00008", customerName: "ООО \"Логистик\"", amountTotal: 56800.00, createdAt: "2025-11-24T09:15:00", status: "in_production", productionStage: "Упаковка", lines: [ { sequence: 1, productName: "Паллетные стеллажи (секция)", quantity: 30 }, { sequence: 2, productName: "Защита стоек", quantity: 60 } ] },
  { id: 9, number: "WH/OUT/00009", customerName: "ЗАО \"Металлург\"", amountTotal: 9500.00, createdAt: "2025-11-24T15:00:00", status: "new", lines: [ { sequence: 1, productName: "Крепежные элементы (комплект)", quantity: 100 } ] },
  { id: 10, number: "WH/OUT/00010", customerName: "ИП Сидоров", amountTotal: 3100.00, createdAt: "2025-11-25T11:45:00", status: "cancelled", lines: [ { sequence: 1, productName: "Полка дополнительная", quantity: 10 } ] },
  { id: 11, number: "WH/OUT/00011", customerName: "ООО \"Альфа\"", amountTotal: 18900.75, createdAt: "2025-11-25T14:20:00", status: "shipped", lines: [ { sequence: 1, productName: "Верстак слесарный", quantity: 5 }, { sequence: 2, productName: "Экран перфорированный", quantity: 5 } ] },
  { id: 12, number: "WH/OUT/00012", customerName: "Гипермаркет \"Стройка\"", amountTotal: 150200.00, createdAt: "2025-11-26T10:00:00", status: "in_production", productionStage: "Комплектация", lines: [ { sequence: 1, productName: "Консольный стеллаж", quantity: 10 }, { sequence: 2, productName: "Тележка гидравлическая", quantity: 4 } ] },
  { id: 13, number: "WH/OUT/00013", customerName: "ООО \"Омега\"", amountTotal: 12345.67, createdAt: "2025-11-26T18:05:00", status: "new", lines: [ { sequence: 1, productName: "Шкаф для раздевалок (2 секции)", quantity: 8 } ] },
  { id: 14, number: "WH/OUT/00014", customerName: "ИП Козлов", amountTotal: 7654.32, createdAt: "2025-11-27T09:30:00", status: "shipped", lines: [ { sequence: 1, productName: "Тумба мобильная", quantity: 6 } ] },
  { id: 15, number: "WH/OUT/00015", customerName: "ФГУП \"Стандарт\"", amountTotal: 29800.00, createdAt: "2025-11-27T13:00:00", status: "in_production", productionStage: "Сборка", lines: [ { sequence: 1, productName: "Стол лабораторный", quantity: 10 } ] },
  { id: 16, number: "WH/OUT/00016", customerName: "ООО \"Вектор\"", amountTotal: 5432.10, createdAt: "2025-11-28T10:10:10", status: "cancelled", lines: [ { sequence: 1, productName: "Ящик для метизов (малый)", quantity: 50 } ] },
  { id: 17, number: "WH/OUT/00017", customerName: "ИП Иванов", amountTotal: 48765.00, createdAt: "2025-11-28T16:45:00", status: "new", lines: [ { sequence: 1, productName: "Система хранения для гаража", quantity: 3 } ] },
  { id: 18, number: "WH/OUT/00018", customerName: "Автосервис \"Турбо\"", amountTotal: 33500.00, createdAt: "2025-11-29T11:00:00", status: "shipped", lines: [ { sequence: 1, productName: "Тележка инструментальная", quantity: 5 }, { sequence: 2, productName: "Набор ложементов", quantity: 5 } ] },
  { id: 19, number: "WH/OUT/00019", customerName: "ООО \"Спектр\"", amountTotal: 21000.00, createdAt: "2025-11-29T17:20:00", status: "in_production", productionStage: "Покраска", lines: [ { sequence: 1, productName: "Шкаф для хранения ЛВЖ", quantity: 2 } ] },
  { id: 20, number: "WH/OUT/00020", customerName: "ИП Смирнов", amountTotal: 13579.00, createdAt: "2025-11-30T10:00:00", status: "new", lines: [ { sequence: 1, productName: "Стеллаж для шин", quantity: 10 } ] },
  { id: 21, number: "WH/OUT/00021", customerName: "ООО \"Квадрат\"", amountTotal: 18420.50, createdAt: "2025-12-01T09:30:00", status: "shipped", lines: [ { sequence: 1, productName: "Кровать металлическая двухъярусная", quantity: 8 } ] },
  { id: 22, number: "WH/OUT/00022", customerName: "ИП Кузнецов", amountTotal: 9999.99, createdAt: "2025-12-01T14:00:00", status: "in_production", productionStage: "Контроль качества", lines: [ { sequence: 1, productName: "Скамья гардеробная", quantity: 15 } ] },
  { id: 23, number: "WH/OUT/00023", customerName: "ОАО \"МегаСтрой\"", amountTotal: 75400.00, createdAt: "2025-12-02T11:25:00", status: "new", lines: [ { sequence: 1, productName: "Передвижной архивный стеллаж", quantity: 4 } ] },
  { id: 24, number: "WH/OUT/00024", customerName: "Сеть аптек \"Здоровье\"", amountTotal: 25600.00, createdAt: "2025-12-02T15:55:00", status: "cancelled", lines: [ { sequence: 1, productName: "Шкаф медицинский", quantity: 12 } ] },
  { id: 25, number: "WH/OUT/00025", customerName: "ООО \"Транзит\"", amountTotal: 63250.00, createdAt: "2025-12-03T10:00:00", status: "in_production", productionStage: "Сборка", lines: [ { sequence: 1, productName: "Почтовый ящик (10 секций)", quantity: 50 }, { sequence: 2, productName: "Ключница настенная", quantity: 25 } ] }
];

@Injectable({ providedIn: 'root' })
export class OrdersService {
  async loadOrders(): Promise<Order[]> {
    return MOCK_ORDERS.map(order => ({
      ...order,
      lines: order.lines.map(line => ({ ...line }))
    }));
  }
}
