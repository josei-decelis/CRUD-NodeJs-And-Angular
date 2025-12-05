import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiService } from './api.service';
import { Product, CreateProductDto } from '../../features/products/models';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:3000/api';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService]
    });
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get health status', () => {
    const mockHealth = { status: 'ok', message: 'API running' };

    service.getHealth().subscribe((result) => {
      expect(result).toEqual(mockHealth);
    });

    const req = httpMock.expectOne(`${apiUrl}/health`);
    expect(req.request.method).toBe('GET');
    req.flush(mockHealth);
  });

  it('should get all products', () => {
    const mockProducts: Product[] = [
      { id: 1, nombre: 'Producto 1', precio: 10, stock: 5, creadoEn: '2025-01-01' }
    ];

    service.getAllProducts().subscribe((result) => {
      expect(result).toEqual(mockProducts);
    });

    const req = httpMock.expectOne(`${apiUrl}/products`);
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });

  it('should create product', () => {
    const createDto: CreateProductDto = { nombre: 'Nuevo', precio: 20, stock: 10 };
    const mockResponse: Product = { id: 2, ...createDto, creadoEn: '2025-01-01' };

    service.createProduct(createDto).subscribe((result) => {
      expect(result).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/products`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(createDto);
    req.flush(mockResponse);
  });
});
