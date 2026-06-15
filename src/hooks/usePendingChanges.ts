import { useMemo } from 'react';
import { useEmployeeStore } from '@/store/useEmployeeStore';
import type { FieldChange, ContractRecord, AttachmentFile } from '@/types/employee';

export interface PendingChangeCounts {
  fieldChanges: number;
  newContracts: number;
  deletedAttachments: number;
  pendingUploads: number;
}

export interface PendingChangeDetails {
  fieldChanges: FieldChange[];
  newContracts: ContractRecord[];
  deletedAttachmentIds: string[];
  pendingUploads: AttachmentFile[];
}

export interface PendingChangesSnapshot {
  hasUnsaved: boolean;
  totalCount: number;
  actionBarTotal: number;
  counts: PendingChangeCounts;
  details: PendingChangeDetails;
}

export function usePendingChanges(): PendingChangesSnapshot {
  const fieldChanges = useEmployeeStore((s) => s.fieldChanges);
  const newContracts = useEmployeeStore((s) => s.newContracts);
  const deletedAttachmentIds = useEmployeeStore((s) => s.deletedAttachmentIds);
  const pendingAttachmentUploads = useEmployeeStore((s) => s.pendingAttachmentUploads);

  return useMemo(() => {
    const fieldChangesCount = fieldChanges.length;
    const newContractsCount = newContracts.length;
    const deletedCount = deletedAttachmentIds.length;
    const pendingUploadsCount = pendingAttachmentUploads.length;

    const totalCount =
      fieldChangesCount + newContractsCount + deletedCount + pendingUploadsCount;

    const actionBarTotal = fieldChangesCount + newContractsCount + deletedCount;

    return {
      hasUnsaved: totalCount > 0,
      totalCount,
      actionBarTotal,
      counts: {
        fieldChanges: fieldChangesCount,
        newContracts: newContractsCount,
        deletedAttachments: deletedCount,
        pendingUploads: pendingUploadsCount,
      },
      details: {
        fieldChanges,
        newContracts,
        deletedAttachmentIds,
        pendingUploads: pendingAttachmentUploads,
      },
    };
  }, [fieldChanges, newContracts, deletedAttachmentIds, pendingAttachmentUploads]);
}
