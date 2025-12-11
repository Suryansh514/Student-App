import { TestBed } from '@angular/core/testing';

import { JsonGet } from './json.get';

describe('JsonGet', () => {
  let service: JsonGet;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JsonGet);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
