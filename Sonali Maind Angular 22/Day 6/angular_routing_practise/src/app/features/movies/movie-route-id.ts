import { Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

export function movieIdFromRoute(route: ActivatedRoute): Signal<string | null> {
  const parentRoute = route.parent;
  const movieRoute = parentRoute?.snapshot.paramMap.has('id') === true ? parentRoute : route;

  return toSignal(movieRoute.paramMap.pipe(map((params) => params.get('id'))), {
    initialValue: movieRoute.snapshot.paramMap.get('id'),
  });
}
