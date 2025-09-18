import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Alltaskmanagement } from './alltaskmanagement';

describe('Alltaskmanagement', () => {
  let component: Alltaskmanagement;
  let fixture: ComponentFixture<Alltaskmanagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Alltaskmanagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Alltaskmanagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
