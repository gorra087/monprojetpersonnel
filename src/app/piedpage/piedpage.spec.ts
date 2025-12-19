import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Piedpage } from './piedpage';

describe('Piedpage', () => {
  let component: Piedpage;
  let fixture: ComponentFixture<Piedpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Piedpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Piedpage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
