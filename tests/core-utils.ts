import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
import {
  Core__ContentFactorySet,
  Core__RewarderFactorySet,
  Core__SaleFactorySet,
  Core__TokenCreated,
  Core__TokenFactorySet,
  Core__TreasurySet,
  OwnershipTransferred
} from "../generated/Core/Core"

export function createCore__ContentFactorySetEvent(
  newContentFactory: Address
): Core__ContentFactorySet {
  let coreContentFactorySetEvent =
    changetype<Core__ContentFactorySet>(newMockEvent())

  coreContentFactorySetEvent.parameters = new Array()

  coreContentFactorySetEvent.parameters.push(
    new ethereum.EventParam(
      "newContentFactory",
      ethereum.Value.fromAddress(newContentFactory)
    )
  )

  return coreContentFactorySetEvent
}

export function createCore__RewarderFactorySetEvent(
  newRewarderFactory: Address
): Core__RewarderFactorySet {
  let coreRewarderFactorySetEvent =
    changetype<Core__RewarderFactorySet>(newMockEvent())

  coreRewarderFactorySetEvent.parameters = new Array()

  coreRewarderFactorySetEvent.parameters.push(
    new ethereum.EventParam(
      "newRewarderFactory",
      ethereum.Value.fromAddress(newRewarderFactory)
    )
  )

  return coreRewarderFactorySetEvent
}

export function createCore__SaleFactorySetEvent(
  newSaleFactory: Address
): Core__SaleFactorySet {
  let coreSaleFactorySetEvent = changetype<Core__SaleFactorySet>(newMockEvent())

  coreSaleFactorySetEvent.parameters = new Array()

  coreSaleFactorySetEvent.parameters.push(
    new ethereum.EventParam(
      "newSaleFactory",
      ethereum.Value.fromAddress(newSaleFactory)
    )
  )

  return coreSaleFactorySetEvent
}

export function createCore__TokenCreatedEvent(
  name: string,
  symbol: string,
  uri: string,
  index: BigInt,
  token: Address,
  content: Address,
  rewarder: Address,
  owner: Address,
  isModerated: boolean
): Core__TokenCreated {
  let coreTokenCreatedEvent = changetype<Core__TokenCreated>(newMockEvent())

  coreTokenCreatedEvent.parameters = new Array()

  coreTokenCreatedEvent.parameters.push(
    new ethereum.EventParam("name", ethereum.Value.fromString(name))
  )
  coreTokenCreatedEvent.parameters.push(
    new ethereum.EventParam("symbol", ethereum.Value.fromString(symbol))
  )
  coreTokenCreatedEvent.parameters.push(
    new ethereum.EventParam("uri", ethereum.Value.fromString(uri))
  )
  coreTokenCreatedEvent.parameters.push(
    new ethereum.EventParam("index", ethereum.Value.fromUnsignedBigInt(index))
  )
  coreTokenCreatedEvent.parameters.push(
    new ethereum.EventParam("token", ethereum.Value.fromAddress(token))
  )
  coreTokenCreatedEvent.parameters.push(
    new ethereum.EventParam("content", ethereum.Value.fromAddress(content))
  )
  coreTokenCreatedEvent.parameters.push(
    new ethereum.EventParam("rewarder", ethereum.Value.fromAddress(rewarder))
  )
  coreTokenCreatedEvent.parameters.push(
    new ethereum.EventParam("owner", ethereum.Value.fromAddress(owner))
  )
  coreTokenCreatedEvent.parameters.push(
    new ethereum.EventParam(
      "isModerated",
      ethereum.Value.fromBoolean(isModerated)
    )
  )

  return coreTokenCreatedEvent
}

export function createCore__TokenFactorySetEvent(
  newTokenFactory: Address
): Core__TokenFactorySet {
  let coreTokenFactorySetEvent =
    changetype<Core__TokenFactorySet>(newMockEvent())

  coreTokenFactorySetEvent.parameters = new Array()

  coreTokenFactorySetEvent.parameters.push(
    new ethereum.EventParam(
      "newTokenFactory",
      ethereum.Value.fromAddress(newTokenFactory)
    )
  )

  return coreTokenFactorySetEvent
}

export function createCore__TreasurySetEvent(
  newTreasury: Address
): Core__TreasurySet {
  let coreTreasurySetEvent = changetype<Core__TreasurySet>(newMockEvent())

  coreTreasurySetEvent.parameters = new Array()

  coreTreasurySetEvent.parameters.push(
    new ethereum.EventParam(
      "newTreasury",
      ethereum.Value.fromAddress(newTreasury)
    )
  )

  return coreTreasurySetEvent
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
