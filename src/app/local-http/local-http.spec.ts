import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocalHttp } from './local-http';

describe('LocalHttp', () => {
  let component: LocalHttp;
  let fixture: ComponentFixture<LocalHttp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocalHttp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LocalHttp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
