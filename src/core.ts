import { BigInt, Bytes } from "@graphprotocol/graph-ts"
import {
  Core,
  Core__ContentFactorySet,
  Core__RewarderFactorySet,
  Core__SaleFactorySet,
  Core__TokenCreated,
  Core__TokenFactorySet,
  Core__TreasurySet,
  OwnershipTransferred
} from "../generated/Core/Core"
import { ExampleEntity } from "../generated/schema"

export function handleCore__ContentFactorySet(
  event: Core__ContentFactorySet
): void {
  // Entities can be loaded from the store using an ID; this ID
  // needs to be unique across all entities of the same type
  const id = event.transaction.hash.concat(
    Bytes.fromByteArray(Bytes.fromBigInt(event.logIndex))
  )
  let entity = ExampleEntity.load(id)

  // Entities only exist after they have been saved to the store;
  // `null` checks allow to create entities on demand
  if (!entity) {
    entity = new ExampleEntity(id)

    // Entity fields can be set using simple assignments
    entity.count = BigInt.fromI32(0)
  }

  // BigInt and BigDecimal math are supported
  entity.count = entity.count + BigInt.fromI32(1)

  // Entity fields can be set based on event parameters
  entity.newContentFactory = event.params.newContentFactory

  // Entities can be written to the store with `.save()`
  entity.save()

  // Note: If a handler doesn't require existing field values, it is faster
  // _not_ to load the entity from the store. Instead, create it fresh with
  // `new Entity(...)`, set the fields that should be updated and save the
  // entity back to the store. Fields that were not set or unset remain
  // unchanged, allowing for partial updates to be applied.

  // It is also possible to access smart contracts from mappings. For
  // example, the contract that has emitted the event can be connected to
  // with:
  //
  // let contract = Contract.bind(event.address)
  //
  // The following functions can then be called on this contract to access
  // state variables and other data:
  //
  // - contract.CONTENT_MIN_INIT_PRICE(...)
  // - contract.INITIAL_SUPPLY(...)
  // - contract.MINIMUM_CORE_AMT_REQUIRED(...)
  // - contract.RESERVE_VIRT_QUOTE_RAW(...)
  // - contract.contentFactory(...)
  // - contract.create(...)
  // - contract.index(...)
  // - contract.index_Token(...)
  // - contract.owner(...)
  // - contract.quote(...)
  // - contract.rewarderFactory(...)
  // - contract.tokenFactory(...)
  // - contract.token_Index(...)
  // - contract.treasury(...)
}

export function handleCore__RewarderFactorySet(
  event: Core__RewarderFactorySet
): void {}

export function handleCore__SaleFactorySet(event: Core__SaleFactorySet): void {}

export function handleCore__TokenCreated(event: Core__TokenCreated): void {}

export function handleCore__TokenFactorySet(
  event: Core__TokenFactorySet
): void {}

export function handleCore__TreasurySet(event: Core__TreasurySet): void {}

export function handleOwnershipTransferred(event: OwnershipTransferred): void {}
