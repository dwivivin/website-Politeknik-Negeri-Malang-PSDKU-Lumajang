import { Pipe, PipeTransform } from '@angular/core';

export type AkreditasiValue = 'a' | 'b' | 'c' | 'unggul' | 'baik_sekali' | 'baik';

const ACCREDITATION_LABELS: Record<AkreditasiValue, string> = {
  a: 'A (Setara Unggul)',
  b: 'B (Setara Baik Sekali)',
  c: 'C (Setara Baik)',
  unggul: 'Unggul',
  baik_sekali: 'Baik Sekali',
  baik: 'Baik',
};

@Pipe({
  name: 'accreditationLabel',
  standalone: true,
})
export class AccreditationLabelPipe implements PipeTransform {
  transform(value?: AkreditasiValue | string | null): string {
    if (!value) return '-';
    const key = value.toLowerCase() as AkreditasiValue;
    return ACCREDITATION_LABELS[key] ?? String(value);
  }
}
