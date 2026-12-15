import { TestBed } from '@angular/core/testing';
import { PlayerManagement } from './player-management';

describe('PlayerManagement', () => {
  let service: PlayerManagement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlayerManagement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
