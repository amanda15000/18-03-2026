import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculoHitratacao } from './calculo-hitratacao';

describe('CalculoHitratacao', () => {
  let component: CalculoHitratacao;
  let fixture: ComponentFixture<CalculoHitratacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculoHitratacao],
    }).compileComponents();

    fixture = TestBed.createComponent(CalculoHitratacao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
