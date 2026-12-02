import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AvailableResources } from './available-resources';

describe('AvailableResources', () => {
  let component: AvailableResources;
  let fixture: ComponentFixture<AvailableResources>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvailableResources],
    }).compileComponents();

    fixture = TestBed.createComponent(AvailableResources);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
