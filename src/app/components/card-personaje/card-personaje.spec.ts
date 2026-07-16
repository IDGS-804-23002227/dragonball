import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardPersonaje } from './card-personaje';

describe('CardPersonaje', () => {
  let component: CardPersonaje;
  let fixture: ComponentFixture<CardPersonaje>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardPersonaje],
    }).compileComponents();

    fixture = TestBed.createComponent(CardPersonaje);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
