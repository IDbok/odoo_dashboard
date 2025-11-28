import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { OrdersService } from './orders.service';
import { Order, OrderStatus } from './orders.types';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, DatePipe]
})
export class AppComponent {
  title = 'Odoo Delivery Orders';

  private readonly ordersService = inject(OrdersService);

  statusDisplay: Record<OrderStatus, { text: string; classes: string; }> = {
    'new': { text: 'Новый', classes: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' },
    'in_production': { text: 'В производстве', classes: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' },
    'shipped': { text: 'Отгружен', classes: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' },
    'cancelled': { text: 'Отменен', classes: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300' }
  };
  
  // --- Pagination State ---
  itemsPerPage = signal(5);
  currentPage = signal(1);

  // Signal to hold the set of expanded order IDs
  expandedOrderIds = signal(new Set<number>());

  // Signal to hold the orders data
  orders = signal<Order[]>([]);

  constructor() {
    this.loadOrders();
  }
  
  // --- Computed Signals for Pagination ---
  paginatedOrders = computed(() => {
    const allOrders = this.orders();
    const start = (this.currentPage() - 1) * this.itemsPerPage();
    const end = start + this.itemsPerPage();
    return allOrders.slice(start, end);
  });
  
  totalPages = computed(() => {
    return Math.ceil(this.orders().length / this.itemsPerPage());
  });

  paginationInfo = computed(() => {
    const totalItems = this.orders().length;
    if (totalItems === 0) return 'Нет заказов для отображения';
    
    const start = (this.currentPage() - 1) * this.itemsPerPage() + 1;
    const end = Math.min(start + this.itemsPerPage() - 1, totalItems);
    
    return `Показано ${start} - ${end} из ${totalItems}`;
  });

  pages = computed((): (number | string)[] => {
    const total = this.totalPages();
    const current = this.currentPage();
    const delta = 1;
    const range: (number | string)[] = [];

    if (total <= 1) return [];

    // Always show the first page
    range.push(1);

    // Add "..." if there is a gap between the first page and the current page group
    if (current - delta > 2) {
      range.push('...');
    }

    // Add pages around the current page
    for (let i = Math.max(2, current - delta); i <= Math.min(total - 1, current + delta); i++) {
      range.push(i);
    }

    // Add "..." if there is a gap between the current page group and the last page
    if (current + delta < total - 1) {
      range.push('...');
    }
    
    // Always show the last page
    if (total > 1) {
      range.push(total);
    }

    return range;
  });
  
  // --- Pagination Methods ---
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  nextPage(): void {
    this.goToPage(this.currentPage() + 1);
  }

  previousPage(): void {
    this.goToPage(this.currentPage() - 1);
  }

  /**
   * Toggles the expansion state of a single order.
   * @param orderId The ID of the order to toggle.
   */
  toggleOrder(orderId: number): void {
    this.expandedOrderIds.update(ids => {
      const newIds = new Set(ids);
      if (newIds.has(orderId)) {
        newIds.delete(orderId);
      } else {
        newIds.add(orderId);
      }
      return newIds;
    });
  }

  /**
   * Checks if an order is expanded.
   * @param orderId The ID of the order to check.
   * @returns True if the order is expanded, false otherwise.
   */
  isOrderExpanded(orderId: number): boolean {
    return this.expandedOrderIds().has(orderId);
  }

  /**
   * Expands all orders on the current page.
   */
  expandAll(): void {
    const currentPageIds = this.paginatedOrders().map(o => o.id);
    this.expandedOrderIds.update(ids => {
      const newIds = new Set(ids);
      for (const id of currentPageIds) {
        newIds.add(id);
      }
      return newIds;
    });
  }

  /**
   * Collapses all orders on the current page.
   */
  collapseAll(): void {
    // FIX: Define currentPageIds to get the IDs of orders on the current page.
    const currentPageIds = this.paginatedOrders().map(o => o.id);
    this.expandedOrderIds.update(ids => {
      const newIds = new Set(ids);
      for (const id of currentPageIds) {
        newIds.delete(id);
      }
      return newIds;
    });
  }

  private async loadOrders(): Promise<void> {
    try {
      const data = await this.ordersService.loadOrders();
      this.orders.set(data);
      this.currentPage.set(1);
      this.expandedOrderIds.set(new Set());
    } catch (error) {
      console.error('Fail to load orders', error);
    }
  }
}
