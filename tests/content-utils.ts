import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
import {
  Approval,
  ApprovalForAll,
  BatchMetadataUpdate,
  Content__Approved,
  Content__Collected,
  Content__Created,
  Content__IsModeratedSet,
  Content__ModeratorsSet,
  Content__RewardAdded,
  Content__UriSet,
  MetadataUpdate,
  OwnershipTransferred,
  Transfer
} from "../generated/Content/Content"

export function createApprovalEvent(
  owner: Address,
  approved: Address,
  tokenId: BigInt
): Approval {
  let approvalEvent = changetype<Approval>(newMockEvent())

  approvalEvent.parameters = new Array()

  approvalEvent.parameters.push(
    new ethereum.EventParam("owner", ethereum.Value.fromAddress(owner))
  )
  approvalEvent.parameters.push(
    new ethereum.EventParam("approved", ethereum.Value.fromAddress(approved))
  )
  approvalEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )

  return approvalEvent
}

export function createApprovalForAllEvent(
  owner: Address,
  operator: Address,
  approved: boolean
): ApprovalForAll {
  let approvalForAllEvent = changetype<ApprovalForAll>(newMockEvent())

  approvalForAllEvent.parameters = new Array()

  approvalForAllEvent.parameters.push(
    new ethereum.EventParam("owner", ethereum.Value.fromAddress(owner))
  )
  approvalForAllEvent.parameters.push(
    new ethereum.EventParam("operator", ethereum.Value.fromAddress(operator))
  )
  approvalForAllEvent.parameters.push(
    new ethereum.EventParam("approved", ethereum.Value.fromBoolean(approved))
  )

  return approvalForAllEvent
}

export function createBatchMetadataUpdateEvent(
  _fromTokenId: BigInt,
  _toTokenId: BigInt
): BatchMetadataUpdate {
  let batchMetadataUpdateEvent = changetype<BatchMetadataUpdate>(newMockEvent())

  batchMetadataUpdateEvent.parameters = new Array()

  batchMetadataUpdateEvent.parameters.push(
    new ethereum.EventParam(
      "_fromTokenId",
      ethereum.Value.fromUnsignedBigInt(_fromTokenId)
    )
  )
  batchMetadataUpdateEvent.parameters.push(
    new ethereum.EventParam(
      "_toTokenId",
      ethereum.Value.fromUnsignedBigInt(_toTokenId)
    )
  )

  return batchMetadataUpdateEvent
}

export function createContent__ApprovedEvent(
  moderator: Address,
  tokenId: BigInt
): Content__Approved {
  let contentApprovedEvent = changetype<Content__Approved>(newMockEvent())

  contentApprovedEvent.parameters = new Array()

  contentApprovedEvent.parameters.push(
    new ethereum.EventParam("moderator", ethereum.Value.fromAddress(moderator))
  )
  contentApprovedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )

  return contentApprovedEvent
}

export function createContent__CollectedEvent(
  who: Address,
  to: Address,
  tokenId: BigInt,
  price: BigInt
): Content__Collected {
  let contentCollectedEvent = changetype<Content__Collected>(newMockEvent())

  contentCollectedEvent.parameters = new Array()

  contentCollectedEvent.parameters.push(
    new ethereum.EventParam("who", ethereum.Value.fromAddress(who))
  )
  contentCollectedEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )
  contentCollectedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  contentCollectedEvent.parameters.push(
    new ethereum.EventParam("price", ethereum.Value.fromUnsignedBigInt(price))
  )

  return contentCollectedEvent
}

export function createContent__CreatedEvent(
  who: Address,
  to: Address,
  tokenId: BigInt,
  uri: string
): Content__Created {
  let contentCreatedEvent = changetype<Content__Created>(newMockEvent())

  contentCreatedEvent.parameters = new Array()

  contentCreatedEvent.parameters.push(
    new ethereum.EventParam("who", ethereum.Value.fromAddress(who))
  )
  contentCreatedEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )
  contentCreatedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  contentCreatedEvent.parameters.push(
    new ethereum.EventParam("uri", ethereum.Value.fromString(uri))
  )

  return contentCreatedEvent
}

export function createContent__IsModeratedSetEvent(
  isModerated: boolean
): Content__IsModeratedSet {
  let contentIsModeratedSetEvent =
    changetype<Content__IsModeratedSet>(newMockEvent())

  contentIsModeratedSetEvent.parameters = new Array()

  contentIsModeratedSetEvent.parameters.push(
    new ethereum.EventParam(
      "isModerated",
      ethereum.Value.fromBoolean(isModerated)
    )
  )

  return contentIsModeratedSetEvent
}

export function createContent__ModeratorsSetEvent(
  account: Address,
  isModerator: boolean
): Content__ModeratorsSet {
  let contentModeratorsSetEvent =
    changetype<Content__ModeratorsSet>(newMockEvent())

  contentModeratorsSetEvent.parameters = new Array()

  contentModeratorsSetEvent.parameters.push(
    new ethereum.EventParam("account", ethereum.Value.fromAddress(account))
  )
  contentModeratorsSetEvent.parameters.push(
    new ethereum.EventParam(
      "isModerator",
      ethereum.Value.fromBoolean(isModerator)
    )
  )

  return contentModeratorsSetEvent
}

export function createContent__RewardAddedEvent(
  rewardToken: Address
): Content__RewardAdded {
  let contentRewardAddedEvent = changetype<Content__RewardAdded>(newMockEvent())

  contentRewardAddedEvent.parameters = new Array()

  contentRewardAddedEvent.parameters.push(
    new ethereum.EventParam(
      "rewardToken",
      ethereum.Value.fromAddress(rewardToken)
    )
  )

  return contentRewardAddedEvent
}

export function createContent__UriSetEvent(uri: string): Content__UriSet {
  let contentUriSetEvent = changetype<Content__UriSet>(newMockEvent())

  contentUriSetEvent.parameters = new Array()

  contentUriSetEvent.parameters.push(
    new ethereum.EventParam("uri", ethereum.Value.fromString(uri))
  )

  return contentUriSetEvent
}

export function createMetadataUpdateEvent(_tokenId: BigInt): MetadataUpdate {
  let metadataUpdateEvent = changetype<MetadataUpdate>(newMockEvent())

  metadataUpdateEvent.parameters = new Array()

  metadataUpdateEvent.parameters.push(
    new ethereum.EventParam(
      "_tokenId",
      ethereum.Value.fromUnsignedBigInt(_tokenId)
    )
  )

  return metadataUpdateEvent
}

export function createOwnershipTransferredEvent(
  previousOwner: Address,
  newOwner: Address
): OwnershipTransferred {
  let ownershipTransferredEvent =
    changetype<OwnershipTransferred>(newMockEvent())

  ownershipTransferredEvent.parameters = new Array()

  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam(
      "previousOwner",
      ethereum.Value.fromAddress(previousOwner)
    )
  )
  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam("newOwner", ethereum.Value.fromAddress(newOwner))
  )

  return ownershipTransferredEvent
}

export function createTransferEvent(
  from: Address,
  to: Address,
  tokenId: BigInt
): Transfer {
  let transferEvent = changetype<Transfer>(newMockEvent())

  transferEvent.parameters = new Array()

  transferEvent.parameters.push(
    new ethereum.EventParam("from", ethereum.Value.fromAddress(from))
  )
  transferEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )
  transferEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )

  return transferEvent
}
