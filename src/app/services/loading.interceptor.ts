import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingService } from './loading.service';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);

  // Nyalakan loader saat request API dimulai
  loadingService.show();

  return next(req).pipe(
    // Matikan loader saat request selesai (baik sukses maupun error)
    finalize(() => loadingService.hide()),
  );
};
