import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumContainer } from './num-container';

describe('NumContainer', () => {
  let component: NumContainer;
  let fixture: ComponentFixture<NumContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(NumContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
