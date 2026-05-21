# Elementos importantes de Angular como framework

> Guía de referencia sobre los conceptos, piezas y flujos clave de **Angular** (enfoque moderno: standalone, signals, control flow nativo).  
> Versión orientativa: **Angular 17+ / 21**.

---

## Tabla de contenidos

1. [¿Qué es Angular?](#1-qué-es-angular)
2. [Arquitectura general](#2-arquitectura-general)
3. [Proyecto y Angular CLI](#3-proyecto-y-angular-cli)
4. [Componentes](#4-componentes)
5. [Plantillas (templates)](#5-plantillas-templates)
6. [Data binding](#6-data-binding)
7. [Directivas](#7-directivas)
8. [Pipes](#8-pipes)
9. [Servicios e inyección de dependencias (DI)](#9-servicios-e-inyección-de-dependencias-di)
10. [Signals y reactividad moderna](#10-signals-y-reactividad-moderna)
11. [RxJS y programación reactiva](#11-rxjs-y-programación-reactiva)
12. [Enrutamiento (Router)](#12-enrutamiento-router)
13. [Formularios](#13-formularios)
14. [HTTP Client](#14-http-client)
15. [Change Detection](#15-change-detection)
16. [Ciclo de vida de un componente](#16-ciclo-de-vida-de-un-componente)
17. [Comunicación entre componentes](#17-comunicación-entre-componentes)
18. [Guards, interceptors y resolvers](#18-guards-interceptors-y-resolvers)
19. [Módulos vs Standalone](#19-módulos-vs-standalone)
20. [Testing](#20-testing)
21. [Build, entornos y despliegue](#21-build-entornos-y-despliegue)
22. [Buenas prácticas](#22-buenas-prácticas)
23. [Glosario rápido](#23-glosario-rápido)

---

## 1. ¿Qué es Angular?

**Angular** es un **framework** de Google para construir aplicaciones web **SPA** (Single Page Application) con **TypeScript**. No es solo una librería de UI: incluye router, formularios, HTTP, inyección de dependencias, compilador, CLI y herramientas de testing.

| Característica | Descripción |
|---|---|
| Lenguaje base | TypeScript (tipado estático) |
| Paradigma | Component-based, declarativo |
| Renderizado | Principalmente en el cliente (CSR); soporta SSR/SSG con Angular Universal |
| Reactividad | Zone.js + Change Detection; cada vez más **Signals** |
| Empaquetado | Esbuild/Vite (Angular 17+) vía `@angular/build` |

**Angular vs librerías:** React y Vue son más flexibles como librerías; Angular impone una **estructura y convenciones** más cerradas, lo que facilita proyectos grandes en equipo.

---

## 2. Arquitectura general

```
┌─────────────────────────────────────────────────────────┐
│                    main.ts                              │
│         bootstrapApplication(App, appConfig)            │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│  App (componente raíz)                                  │
│  ├── Template (HTML)                                    │
│  ├── Styles (CSS/SCSS)                                  │
│  ├── imports: [RouterOutlet, OtrosComponentes...]       │
│  └── inject(): Servicios                                │
└────────────────────────┬────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        ▼                ▼                ▼
   Componentes       Servicios         Router
   (vista + lógica)  (lógica compartida) (navegación)
        │                │                │
        └────────────────┴────────────────┘
                         │
                    HTTP Client ──► API REST
```

**Piezas fundamentales:**

- **Componente:** unidad de UI reutilizable (clase + template + estilos).
- **Servicio:** lógica de negocio, acceso a datos, estado compartido.
- **Directiva:** modifica el DOM o el comportamiento de elementos.
- **Pipe:** transforma datos en la plantilla (`fecha`, `currency`, etc.).
- **Injector:** contenedor que resuelve dependencias (DI).
- **Router:** mapea URLs a componentes/vistas.

---

## 3. Proyecto y Angular CLI

### Estructura típica

```
angular-incepcion/
├── angular.json          # Configuración del workspace y build
├── package.json
├── tsconfig.json         # TypeScript
├── public/               # Assets estáticos (favicon, etc.)
└── src/
    ├── index.html        # Punto de entrada HTML
    ├── main.ts           # Bootstrap de la app
    ├── styles.css        # Estilos globales
    └── app/
        ├── app.ts        # Componente raíz (standalone)
        ├── app.config.ts # Providers globales
        ├── app.routes.ts # Definición de rutas
        └── ...
```

### Comandos CLI esenciales

| Comando | Uso |
|---|---|
| `ng serve` / `npm start` | Servidor de desarrollo (puerto 4200) |
| `ng build` | Compila para producción en `dist/` |
| `ng generate component nombre` | Crea un componente |
| `ng generate service nombre` | Crea un servicio |
| `ng generate guard nombre` | Crea un guard de rutas |
| `ng test` | Ejecuta tests (Vitest/Jasmine según versión) |

### `app.config.ts` — configuración global

```typescript
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
  ],
};
```

Los **providers** registran servicios, interceptors, guards y configuraciones a nivel de aplicación.

---

## 4. Componentes

Un **componente** es la unidad central de Angular. Combina:

- **Clase TypeScript** — estado y métodos.
- **Template HTML** — vista declarativa.
- **Estilos CSS/SCSS** — encapsulados por defecto.

### Decorador `@Component`

```typescript
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',           // Etiqueta HTML: <app-root></app-root>
  standalone: true,               // No requiere NgModule (estándar moderno)
  imports: [RouterOutlet],        // Dependencias del template
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Mi App');
}
```

### Selector

- **`selector: 'app-user'`** → `<app-user></app-user>`
- **`selector: '[appHighlight]'`** → atributo en un elemento
- **`selector: '.menu-item'`** → clase CSS

### Encapsulación de estilos

| Opción | Comportamiento |
|---|---|
| `Emulated` (default) | Añade atributos únicos; estilos no filtran fuera |
| `ShadowDom` | Usa Shadow DOM nativo |
| `None` | Estilos globales (afectan toda la app) |

---

## 5. Plantillas (templates)

La plantilla es HTML extendido con sintaxis Angular.

### Control flow nativo (Angular 17+)

Reemplaza `*ngIf`, `*ngFor`, `*ngSwitch`:

```html
@if (usuario()) {
  <p>Hola, {{ usuario()!.nombre }}</p>
} @else {
  <p>Invitado</p>
}

@for (item of items(); track item.id) {
  <li>{{ item.nombre }}</li>
} @empty {
  <li>No hay elementos</li>
}

@switch (estado()) {
  @case ('activo') { <span>Activo</span> }
  @case ('inactivo') { <span>Inactivo</span> }
  @default { <span>Desconocido</span> }
}
```

### `track` en `@for`

Siempre usar **`track`** con un identificador único (`item.id`) para rendimiento y evitar re-render innecesario.

### Referencias de template

```html
<input #nombreInput />
<button (click)="nombreInput.focus()">Enfocar</button>
```

### `ng-content` — proyección de contenido

```html
<!-- card.component.html -->
<div class="card">
  <ng-content select="[card-header]"></ng-content>
  <ng-content></ng-content>
</div>
```

Permite componentes contenedores (wrapper) que reciben contenido del padre.

---

## 6. Data binding

Angular ofrece cuatro tipos de enlace de datos:

| Tipo | Sintaxis | Dirección | Ejemplo |
|---|---|---|---|
| Interpolación | `{{ valor }}` | Componente → Vista | `{{ title() }}` |
| Property binding | `[prop]="expr"` | Componente → Vista | `[disabled]="!valido"` |
| Event binding | `(event)="handler()"` | Vista → Componente | `(click)="guardar()"` |
| Two-way binding | `[(ngModel)]="campo"` | Bidireccional | Requiere `FormsModule` |

### Binding de propiedades y atributos

```html
<img [src]="urlImagen" [alt]="descripcion" />
<button [attr.aria-label]="etiqueta">...</button>
<button [class.activo]="isActive()">...</button>
<button [style.color]="colorTexto">...</button>
```

### Two-way binding con signals (moderno)

```html
<input [value]="nombre()" (input)="nombre.set($any($event.target).value)" />
```

O con `FormsModule` / reactive forms para formularios complejos.

---

## 7. Directivas

### Directivas estructurales (legacy, aún presentes)

Modifican la estructura del DOM:

| Directiva | Función | Equivalente moderno |
|---|---|---|
| `*ngIf` | Muestra/oculta | `@if` |
| `*ngFor` | Itera listas | `@for` |
| `*ngSwitch` | Switch/case | `@switch` |

### Directivas de atributo

Modifican apariencia o comportamiento:

```html
<input appAutofocus />
<div [ngClass]="{ activo: isActive(), error: hasError() }">...</div>
<div [ngStyle]="{ 'font-size.px': size }">...</div>
```

### Directiva personalizada

```typescript
import { Directive, ElementRef, inject, input, effect } from '@angular/core';

@Directive({ selector: '[appHighlight]', standalone: true })
export class HighlightDirective {
  color = input('yellow');
  private el = inject(ElementRef);

  constructor() {
    effect(() => {
      this.el.nativeElement.style.backgroundColor = this.color();
    });
  }
}
```

---

## 8. Pipes

Transforman datos **en la plantilla** sin modificar el valor original.

### Pipes integrados

| Pipe | Uso |
|---|---|
| `date` | Formatear fechas |
| `currency` | Moneda |
| `decimal` / `percent` | Números |
| `uppercase` / `lowercase` / `titlecase` | Texto |
| `json` | Depuración |
| `async` | Desuscribe Observables/Promises automáticamente |
| `slice` | Subcadenas/arreglos |

```html
<p>{{ fecha | date:'dd/MM/yyyy' }}</p>
<p>{{ precio | currency:'USD':'symbol':'1.2-2' }}</p>
<p>{{ usuario$ | async }}</p>
```

### Pipe personalizado

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'resaltar', standalone: true })
export class ResaltarPipe implements PipeTransform {
  transform(valor: string, termino: string): string {
    if (!termino) return valor;
    return valor.replace(new RegExp(termino, 'gi'), '<mark>$&</mark>');
  }
}
```

> **Pure vs impure:** un pipe `pure: false` se ejecuta en cada ciclo de detección de cambios (costoso).

---

## 9. Servicios e inyección de dependencias (DI)

Los **servicios** encapsulan lógica reutilizable: APIs, autenticación, estado, utilidades.

```typescript
import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })  // Singleton a nivel app
export class UserService {
  private readonly users = signal<User[]>([]);
  readonly total = computed(() => this.users().length);

  addUser(user: User): void {
    this.users.update(list => [...list, user]);
  }
}
```

### Niveles de `providedIn`

| Valor | Alcance |
|---|---|
| `'root'` | Un solo instance en toda la app |
| `'platform'` | Compartido entre apps en la misma página |
| `'any'` | Una instancia por lazy-loaded module |
| En `@Component({ providers: [...] })` | Una instancia por componente |

### `inject()` — forma moderna

```typescript
import { Component, inject } from '@angular/core';
import { UserService } from './user.service';

@Component({ ... })
export class UserList {
  private userService = inject(UserService);
}
```

Preferible al constructor clásico cuando solo se inyectan dependencias.

### InjectionToken

Para valores de configuración no-clase:

```typescript
export const API_URL = new InjectionToken<string>('API_URL');

// En app.config.ts
{ provide: API_URL, useValue: 'https://api.ejemplo.com' }
```

---

## 10. Signals y reactividad moderna

**Signals** (Angular 16+) son valores reactivos primitivos que integran mejor la detección de cambios.

| API | Descripción |
|---|---|
| `signal(valor)` | Estado mutable con `.set()` / `.update()` |
| `computed(() => ...)` | Valor derivado, se recalcula automáticamente |
| `effect(() => ...)` | Efecto secundario al cambiar signals |
| `input()` / `input.required()` | Inputs de componente como signals |
| `output()` | Eventos emitidos al padre |
| `model()` | Two-way binding con signals |

```typescript
import { Component, signal, computed, effect } from '@angular/core';

@Component({ ... })
export class Contador {
  count = signal(0);
  double = computed(() => this.count() * 2);

  constructor() {
    effect(() => console.log('Count:', this.count()));
  }

  increment(): void {
    this.count.update(n => n + 1);
  }
}
```

### `input()` y `output()`

```typescript
import { Component, input, output } from '@angular/core';

@Component({ selector: 'app-hijo', ... })
export class Hijo {
  nombre = input.required<string>();
  edad = input(0);
  seleccionado = output<string>();

  emitir(): void {
    this.seleccionado.emit(this.nombre());
  }
}
```

```html
<app-hijo [nombre]="'Ana'" [edad]="25" (seleccionado)="onSelect($event)" />
```

---

## 11. RxJS y programación reactiva

Angular usa **RxJS** extensivamente (HTTP, Router events, FormControl valueChanges).

### Conceptos clave

| Concepto | Descripción |
|---|---|
| **Observable** | Stream de valores en el tiempo |
| **Observer** | `{ next, error, complete }` |
| **Subscription** | Conexión activa; debe desuscribirse |
| **Operator** | Transforma el stream (`map`, `filter`, `switchMap`) |
| **Subject** | Observable + Observer (multicast) |
| **BehaviorSubject** | Subject con valor inicial |

### Operadores comunes

```typescript
import { map, filter, switchMap, catchError, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { of } from 'rxjs';

this.http.get<User[]>('/api/users').pipe(
  map(users => users.filter(u => u.activo)),
  catchError(err => { console.error(err); return of([]); })
).subscribe(users => this.users.set(users));
```

| Operador | Uso típico |
|---|---|
| `map` | Transformar cada emisión |
| `filter` | Filtrar emisiones |
| `switchMap` | Cancelar request anterior (búsquedas) |
| `mergeMap` | Requests paralelos |
| `debounceTime` | Esperar pausa (input de búsqueda) |
| `takeUntilDestroyed()` | Auto-unsubscribe en componentes |

### `async` pipe vs subscribe manual

Preferir **`async` pipe** o **`toSignal()`** para evitar memory leaks:

```typescript
import { toSignal } from '@angular/core/rxjs-interop';

users = toSignal(this.userService.getUsers(), { initialValue: [] });
```

---

## 12. Enrutamiento (Router)

El **Router** mapea URLs a componentes y gestiona navegación sin recargar la página.

### Definición de rutas

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'users/:id', component: UserDetailComponent },
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin.component').then(m => m.AdminComponent),
    canActivate: [authGuard],
  },
  { path: '**', component: NotFoundComponent },
];
```

### Lazy loading

Carga módulos/componentes bajo demanda → bundles más pequeños:

```typescript
{
  path: 'dashboard',
  loadChildren: () => import('./dashboard/routes').then(m => m.DASHBOARD_ROUTES),
}
```

### Navegación

```html
<a routerLink="/home" routerLinkActive="activo">Inicio</a>
<a [routerLink]="['/users', userId]">Ver usuario</a>
```

```typescript
import { Router } from '@angular/router';
this.router.navigate(['/users', id]);
this.router.navigateByUrl('/home');
```

### Parámetros de ruta

```typescript
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

id = toSignal(this.route.paramMap.pipe(map(p => p.get('id'))));
```

### Rutas anidadas (child routes)

```typescript
{
  path: 'settings',
  component: SettingsLayout,
  children: [
    { path: 'profile', component: ProfileComponent },
    { path: 'security', component: SecurityComponent },
  ],
}
```

Template del layout: `<router-outlet />`

---

## 13. Formularios

Angular ofrece dos enfoques:

### Template-driven forms

```typescript
import { FormsModule } from '@angular/forms';

@Component({ imports: [FormsModule], ... })
```

```html
<form #f="ngForm" (ngSubmit)="onSubmit(f.value)">
  <input name="email" ngModel required email #email="ngModel" />
  @if (email.invalid && email.touched) {
    <span>Email inválido</span>
  }
  <button [disabled]="f.invalid">Enviar</button>
</form>
```

- Más simple, lógica en template.
- Menos testeable en formularios complejos.

### Reactive forms (recomendado para apps medianas/grandes)

```typescript
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({ imports: [ReactiveFormsModule], ... })
export class LoginForm {
  private fb = inject(FormBuilder);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  onSubmit(): void {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }
}
```

```html
<form [formGroup]="form" (ngSubmit)="onSubmit()">
  <input formControlName="email" />
  @if (form.controls.email.errors?.['required']) {
    <span>Requerido</span>
  }
</form>
```

### FormArray y FormGroup anidados

Para listas dinámicas de campos (teléfonos, direcciones, ítems de pedido).

### Validadores

- **Sincrónicos:** `required`, `minLength`, `pattern`, custom validators.
- **Asincrónicos:** verificación en servidor (email único, etc.).

---

## 14. HTTP Client

`HttpClient` (de `@angular/common/http`) consume APIs REST.

```typescript
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = 'https://api.ejemplo.com';

  getUsers() {
    return this.http.get<User[]>(`${this.baseUrl}/users`);
  }

  createUser(user: User) {
    return this.http.post<User>(`${this.baseUrl}/users`, user);
  }

  updateUser(id: number, user: Partial<User>) {
    return this.http.patch<User>(`${this.baseUrl}/users/${id}`, user);
  }

  deleteUser(id: number) {
    return this.http.delete<void>(`${this.baseUrl}/users/${id}`);
  }
}
```

### Métodos HTTP

| Método | Uso |
|---|---|
| `get` | Obtener recursos |
| `post` | Crear |
| `put` | Reemplazar completo |
| `patch` | Actualización parcial |
| `delete` | Eliminar |

### Interceptors

Middleware para todas las peticiones:

```typescript
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if (token) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  return next(req);
};

// app.config.ts
provideHttpClient(withInterceptors([authInterceptor]))
```

Casos típicos: tokens JWT, logging, manejo global de errores, loading spinner.

---

## 15. Change Detection

Angular detecta cambios y actualiza la vista.

### Estrategias

| Estrategia | Comportamiento |
|---|---|
| **Default** | Revisa todo el árbol en cada evento async (Zone.js) |
| **OnPush** | Solo actualiza si cambian `@Input`, eventos del componente, Observables con async pipe, o signals |

```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  ...
})
```

### Zone.js

Parchea APIs async (`setTimeout`, eventos DOM, HTTP) para disparar detección de cambios automáticamente.

Angular avanza hacia **Zoneless** (experimental): detección basada en signals sin Zone.js.

### Signals + OnPush

Los signals marcan componentes como "dirty" automáticamente → mejor rendimiento con OnPush sin esfuerzo extra.

---

## 16. Ciclo de vida de un componente

Hooks ejecutados en orden:

| Hook | Momento |
|---|---|
| `constructor` | Instanciación (inyectar DI aquí) |
| `ngOnChanges` | Cuando cambian `@Input` |
| `ngOnInit` | Una vez tras primera inicialización de inputs |
| `ngDoCheck` | Cada ciclo de detección de cambios |
| `ngAfterContentInit` | Tras proyectar `ng-content` |
| `ngAfterContentChecked` | Tras cada check de contenido proyectado |
| `ngAfterViewInit` | Tras inicializar vista + hijos |
| `ngAfterViewChecked` | Tras cada check de la vista |
| `ngOnDestroy` | Antes de destruir el componente |

```typescript
import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Subscription } from 'rxjs';

@Component({ ... })
export class MiComponente implements OnInit, OnDestroy {
  private sub?: Subscription;

  ngOnInit(): void {
    // Inicialización: cargar datos, suscripciones
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe(); // Limpiar recursos
  }
}
```

**Regla práctica:** usar `ngOnInit` para lógica de arranque; `ngOnDestroy` para cleanup. Con signals/`takeUntilDestroyed()`, menos suscripciones manuales.

---

## 17. Comunicación entre componentes

| Mecanismo | Dirección | Uso |
|---|---|---|
| `@Input` / `input()` | Padre → Hijo | Pasar datos |
| `@Output` / `output()` | Hijo → Padre | Emitir eventos |
| `model()` | Bidireccional | Estado compartido padre-hijo |
| Servicio compartido | Cualquiera | Estado global o entre hermanos |
| Signals en servicio | Cualquiera | Estado reactivo centralizado |
| Router + query params | Entre rutas | Compartir estado vía URL |

### ViewChild / ContentChild

Acceder a elementos hijos o directivas en el template:

```typescript
import { viewChild, ElementRef } from '@angular/core';

inputRef = viewChild<ElementRef>('miInput');
```

---

## 18. Guards, interceptors y resolvers

### Route Guards

| Guard | Función |
|---|---|
| `canActivate` | ¿Puede acceder a la ruta? |
| `canActivateChild` | ¿Puede acceder a rutas hijas? |
| `canDeactivate` | ¿Puede salir? (formularios sin guardar) |
| `canMatch` | ¿Coincide la ruta? (lazy loading condicional) |

```typescript
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const isLoggedIn = !!localStorage.getItem('token');
  return isLoggedIn || router.createUrlTree(['/login']);
};
```

### Resolvers

Precargan datos **antes** de activar la ruta:

```typescript
export const userResolver: ResolveFn<User> = (route) => {
  return inject(UserService).getUser(route.paramMap.get('id')!);
};
```

---

## 19. Módulos vs Standalone

### NgModule (legacy, aún soportado)

```typescript
@NgModule({
  declarations: [AppComponent, UserListComponent],
  imports: [BrowserModule, RouterModule],
  providers: [UserService],
  bootstrap: [AppComponent],
})
export class AppModule {}
```

Agrupaba componentes, directivas y pipes. Requería importar módulos enteros.

### Standalone (estándar desde Angular 17+)

```typescript
@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, UserCardComponent],
  ...
})
```

- Cada componente declara sus propias dependencias.
- Menos boilerplate, mejor tree-shaking.
- Nuevos proyectos CLI ya no generan NgModules por defecto.

---

## 20. Testing

### Unit tests

Angular CLI genera tests con **Vitest** (Angular 21) o Jasmine/Karma en versiones anteriores.

```typescript
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
```

### Herramientas

| Herramienta | Uso |
|---|---|
| `TestBed` | Configura módulo de testing |
| `ComponentFixture` | Instancia del componente en DOM de prueba |
| `DebugElement` | Consultar DOM renderizado |
| `HttpTestingController` | Mock de peticiones HTTP |

### E2E

Playwright o Cypress para pruebas de extremo a extremo en navegador real.

---

## 21. Build, entornos y despliegue

### Configuraciones

| Comando | Resultado |
|---|---|
| `ng build` | Producción optimizada |
| `ng build --configuration development` | Sin minificar, con source maps |

### Optimizaciones de producción

- **Tree-shaking** — elimina código no usado
- **AOT compilation** — compila templates en build time
- **Lazy loading** — chunks separados por ruta
- **Hashing de archivos** — cache busting

### Variables de entorno

```typescript
// environments/environment.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.prod.com',
};
```

En Angular 17+ también se usan **`import.meta.env`** o configuración en `angular.json` con `fileReplacements`.

### Despliegue

El contenido de `dist/angular-incepcion/browser/` se sirve como sitio estático (Nginx, Firebase Hosting, Vercel, Netlify, GitHub Pages).

Para **SSR/SSG**: Angular Universal genera HTML en servidor o en build time.

---

## 22. Buenas prácticas

1. **Preferir standalone components** y `inject()` sobre NgModules y constructor DI.
2. **Usar signals** para estado local; servicios con signals para estado compartido.
3. **OnPush** en componentes que no necesitan detección default.
4. **Reactive forms** para formularios complejos; validación tipada.
5. **Lazy loading** de rutas/features grandes.
6. **Evitar lógica pesada en templates** — mover a computed signals o métodos claros.
7. **Desuscribir Observables** o usar `async` pipe / `toSignal()` / `takeUntilDestroyed()`.
8. **Interceptors** para auth y errores HTTP centralizados.
9. **Track en `@for`** siempre con identificador único.
10. **Smart vs Presentational components:**
    - **Smart (container):** obtiene datos, maneja estado.
    - **Presentational (dumb):** solo recibe inputs y emite outputs.
11. **Tipado estricto** con TypeScript (`strict: true`).
12. **No mutar arrays/objetos en signals** — usar `.update()` con copias inmutables.

---

## 23. Glosario rápido

| Término | Significado |
|---|---|
| **SPA** | Single Page Application |
| **Bootstrap** | Arranque inicial de la app en el DOM |
| **DI** | Dependency Injection |
| **AOT** | Ahead-of-Time compilation |
| **JIT** | Just-in-Time (dev, legacy) |
| **Zone.js** | Librería que detecta tareas async |
| **Standalone** | Componente autónomo sin NgModule |
| **Signal** | Primitivo reactivo de Angular |
| **Observable** | Stream reactivo de RxJS |
| **Guard** | Protección de rutas |
| **Interceptor** | Middleware HTTP |
| **Pipe** | Transformador de datos en template |
| **Directive** | Comportamiento/atributo en DOM |
| **Lazy loading** | Carga diferida de código |
| **Tree-shaking** | Eliminación de código muerto en build |

---

## Resumen visual: flujo de una petición típica

```
Usuario hace clic
      │
      ▼
Componente (event binding)
      │
      ▼
Servicio (lógica de negocio)
      │
      ▼
HttpClient (+ Interceptor auth)
      │
      ▼
API REST
      │
      ▼
Observable → signal / template
      │
      ▼
Change Detection actualiza la vista
```

---

*Documento generado para el proyecto `angular-incepcion` — UNETI Trayecto III, Programación.*
