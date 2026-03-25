import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogCreate } from './dialog-create';

describe('DialogCreate', () => {
  let component: DialogCreate;
  let fixture: ComponentFixture<DialogCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
