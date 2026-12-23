import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterDosen',
  standalone: true,
})
export class FilterDosenPipe implements PipeTransform {
  transform(items: any[], keyword: string, prodi: string): any[] {
    if (!items) return [];

    const search = keyword ? keyword.toLowerCase() : '';
    const filterProdi = prodi ? prodi.toLowerCase() : '';

    return items.filter((item) => {
      // 1. Keyword Search
      const nameMatch = item.nama && item.nama.toLowerCase().includes(search);
      const nipMatch = item.nip && item.nip.toLowerCase().includes(search);
      const matchesKeyword = !search || nameMatch || nipMatch;

      // 2. Prodi Filter
      const itemProdi = item.prodi?.nama ? item.prodi.nama.toLowerCase() : '';
      const matchesProdi = !filterProdi || itemProdi.includes(filterProdi);

      return matchesKeyword && matchesProdi;
    });
  }
}
