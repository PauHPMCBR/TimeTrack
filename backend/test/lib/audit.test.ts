import { describe, it, expect } from 'vitest';
import { AuditEvent } from '@/models';

describe('AuditEvent model', () => {
    it('accepts an event without an authenticated actor', () => {
        const doc = new AuditEvent({
            actorId: '',
            action: 'email_sent',
            targetType: 'email',
            targetId: 'someone@example.com',
            ip: '',
            metadata: JSON.stringify({ kind: 'passwordReset' }),
            timestamp: new Date(),
        });

        expect(doc.validateSync()).toBeUndefined();
    });
});
