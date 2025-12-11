import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemoteHttp } from './remote-http';

describe('RemoteHttp', () => {
  let component: RemoteHttp;
  let fixture: ComponentFixture<RemoteHttp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemoteHttp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemoteHttp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
