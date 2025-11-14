import {
  Approval as ApprovalEvent,
  ApprovalForAll as ApprovalForAllEvent,
  BatchMetadataUpdate as BatchMetadataUpdateEvent,
  Content__Approved as Content__ApprovedEvent,
  Content__Collected as Content__CollectedEvent,
  Content__Created as Content__CreatedEvent,
  Content__IsModeratedSet as Content__IsModeratedSetEvent,
  Content__ModeratorsSet as Content__ModeratorsSetEvent,
  Content__RewardAdded as Content__RewardAddedEvent,
  Content__UriSet as Content__UriSetEvent,
  MetadataUpdate as MetadataUpdateEvent,
  OwnershipTransferred as OwnershipTransferredEvent,
  Transfer as TransferEvent,
} from "../generated/Content/Content";
import {} from "../generated/schema";

export function handleApproval(event: ApprovalEvent): void {}

export function handleApprovalForAll(event: ApprovalForAllEvent): void {}

export function handleBatchMetadataUpdate(
  event: BatchMetadataUpdateEvent
): void {}

export function handleContent__Approved(event: Content__ApprovedEvent): void {}

export function handleContent__Collected(
  event: Content__CollectedEvent
): void {}

export function handleContent__IsModeratedSet(
  event: Content__IsModeratedSetEvent
): void {}

export function handleContent__ModeratorsSet(
  event: Content__ModeratorsSetEvent
): void {}

export function handleContent__RewardAdded(
  event: Content__RewardAddedEvent
): void {}

export function handleContent__UriSet(event: Content__UriSetEvent): void {}

export function handleMetadataUpdate(event: MetadataUpdateEvent): void {}

export function handleOwnershipTransferred(
  event: OwnershipTransferredEvent
): void {}

export function handleTransfer(event: TransferEvent): void {}
