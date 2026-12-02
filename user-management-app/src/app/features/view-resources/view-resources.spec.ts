import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewResources } from './view-resources';

describe('ViewResources', () => {
  let component: ViewResources;
  let fixture: ComponentFixture<ViewResources>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewResources],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewResources);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
