import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
import {
  Approval,
  DelegateChanged,
  DelegateVotesChanged,
  EIP712DomainChanged,
  Token__Borrow,
  Token__Burn,
  Token__BurnReserves,
  Token__ContentFee,
  Token__Heal,
  Token__HealReserves,
  Token__ProviderFee,
  Token__Repay,
  Token__Swap,
  Token__SyncReserves,
  Token__TreasuryFee,
  Transfer
} from "../generated/Token/Token"

export function createApprovalEvent(
  owner: Address,
  spender: Address,
  value: BigInt
): Approval {
  let approvalEvent = changetype<Approval>(newMockEvent())

  approvalEvent.parameters = new Array()

  approvalEvent.parameters.push(
    new ethereum.EventParam("owner", ethereum.Value.fromAddress(owner))
  )
  approvalEvent.parameters.push(
    new ethereum.EventParam("spender", ethereum.Value.fromAddress(spender))
  )
  approvalEvent.parameters.push(
    new ethereum.EventParam("value", ethereum.Value.fromUnsignedBigInt(value))
  )

  return approvalEvent
}

export function createDelegateChangedEvent(
  delegator: Address,
  fromDelegate: Address,
  toDelegate: Address
): DelegateChanged {
  let delegateChangedEvent = changetype<DelegateChanged>(newMockEvent())

  delegateChangedEvent.parameters = new Array()

  delegateChangedEvent.parameters.push(
    new ethereum.EventParam("delegator", ethereum.Value.fromAddress(delegator))
  )
  delegateChangedEvent.parameters.push(
    new ethereum.EventParam(
      "fromDelegate",
      ethereum.Value.fromAddress(fromDelegate)
    )
  )
  delegateChangedEvent.parameters.push(
    new ethereum.EventParam(
      "toDelegate",
      ethereum.Value.fromAddress(toDelegate)
    )
  )

  return delegateChangedEvent
}

export function createDelegateVotesChangedEvent(
  delegate: Address,
  previousBalance: BigInt,
  newBalance: BigInt
): DelegateVotesChanged {
  let delegateVotesChangedEvent =
    changetype<DelegateVotesChanged>(newMockEvent())

  delegateVotesChangedEvent.parameters = new Array()

  delegateVotesChangedEvent.parameters.push(
    new ethereum.EventParam("delegate", ethereum.Value.fromAddress(delegate))
  )
  delegateVotesChangedEvent.parameters.push(
    new ethereum.EventParam(
      "previousBalance",
      ethereum.Value.fromUnsignedBigInt(previousBalance)
    )
  )
  delegateVotesChangedEvent.parameters.push(
    new ethereum.EventParam(
      "newBalance",
      ethereum.Value.fromUnsignedBigInt(newBalance)
    )
  )

  return delegateVotesChangedEvent
}

export function createEIP712DomainChangedEvent(): EIP712DomainChanged {
  let eip712DomainChangedEvent = changetype<EIP712DomainChanged>(newMockEvent())

  eip712DomainChangedEvent.parameters = new Array()

  return eip712DomainChangedEvent
}

export function createToken__BorrowEvent(
  who: Address,
  to: Address,
  quoteRaw: BigInt
): Token__Borrow {
  let tokenBorrowEvent = changetype<Token__Borrow>(newMockEvent())

  tokenBorrowEvent.parameters = new Array()

  tokenBorrowEvent.parameters.push(
    new ethereum.EventParam("who", ethereum.Value.fromAddress(who))
  )
  tokenBorrowEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )
  tokenBorrowEvent.parameters.push(
    new ethereum.EventParam(
      "quoteRaw",
      ethereum.Value.fromUnsignedBigInt(quoteRaw)
    )
  )

  return tokenBorrowEvent
}

export function createToken__BurnEvent(
  who: Address,
  tokenAmt: BigInt
): Token__Burn {
  let tokenBurnEvent = changetype<Token__Burn>(newMockEvent())

  tokenBurnEvent.parameters = new Array()

  tokenBurnEvent.parameters.push(
    new ethereum.EventParam("who", ethereum.Value.fromAddress(who))
  )
  tokenBurnEvent.parameters.push(
    new ethereum.EventParam(
      "tokenAmt",
      ethereum.Value.fromUnsignedBigInt(tokenAmt)
    )
  )

  return tokenBurnEvent
}

export function createToken__BurnReservesEvent(
  tokenAmt: BigInt,
  reserveBurn: BigInt
): Token__BurnReserves {
  let tokenBurnReservesEvent = changetype<Token__BurnReserves>(newMockEvent())

  tokenBurnReservesEvent.parameters = new Array()

  tokenBurnReservesEvent.parameters.push(
    new ethereum.EventParam(
      "tokenAmt",
      ethereum.Value.fromUnsignedBigInt(tokenAmt)
    )
  )
  tokenBurnReservesEvent.parameters.push(
    new ethereum.EventParam(
      "reserveBurn",
      ethereum.Value.fromUnsignedBigInt(reserveBurn)
    )
  )

  return tokenBurnReservesEvent
}

export function createToken__ContentFeeEvent(
  to: Address,
  quoteRaw: BigInt,
  tokenAmt: BigInt
): Token__ContentFee {
  let tokenContentFeeEvent = changetype<Token__ContentFee>(newMockEvent())

  tokenContentFeeEvent.parameters = new Array()

  tokenContentFeeEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )
  tokenContentFeeEvent.parameters.push(
    new ethereum.EventParam(
      "quoteRaw",
      ethereum.Value.fromUnsignedBigInt(quoteRaw)
    )
  )
  tokenContentFeeEvent.parameters.push(
    new ethereum.EventParam(
      "tokenAmt",
      ethereum.Value.fromUnsignedBigInt(tokenAmt)
    )
  )

  return tokenContentFeeEvent
}

export function createToken__HealEvent(
  who: Address,
  quoteRaw: BigInt
): Token__Heal {
  let tokenHealEvent = changetype<Token__Heal>(newMockEvent())

  tokenHealEvent.parameters = new Array()

  tokenHealEvent.parameters.push(
    new ethereum.EventParam("who", ethereum.Value.fromAddress(who))
  )
  tokenHealEvent.parameters.push(
    new ethereum.EventParam(
      "quoteRaw",
      ethereum.Value.fromUnsignedBigInt(quoteRaw)
    )
  )

  return tokenHealEvent
}

export function createToken__HealReservesEvent(
  quoteWad: BigInt,
  virtAddWad: BigInt
): Token__HealReserves {
  let tokenHealReservesEvent = changetype<Token__HealReserves>(newMockEvent())

  tokenHealReservesEvent.parameters = new Array()

  tokenHealReservesEvent.parameters.push(
    new ethereum.EventParam(
      "quoteWad",
      ethereum.Value.fromUnsignedBigInt(quoteWad)
    )
  )
  tokenHealReservesEvent.parameters.push(
    new ethereum.EventParam(
      "virtAddWad",
      ethereum.Value.fromUnsignedBigInt(virtAddWad)
    )
  )

  return tokenHealReservesEvent
}

export function createToken__ProviderFeeEvent(
  to: Address,
  quoteRaw: BigInt,
  tokenAmt: BigInt
): Token__ProviderFee {
  let tokenProviderFeeEvent = changetype<Token__ProviderFee>(newMockEvent())

  tokenProviderFeeEvent.parameters = new Array()

  tokenProviderFeeEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )
  tokenProviderFeeEvent.parameters.push(
    new ethereum.EventParam(
      "quoteRaw",
      ethereum.Value.fromUnsignedBigInt(quoteRaw)
    )
  )
  tokenProviderFeeEvent.parameters.push(
    new ethereum.EventParam(
      "tokenAmt",
      ethereum.Value.fromUnsignedBigInt(tokenAmt)
    )
  )

  return tokenProviderFeeEvent
}

export function createToken__RepayEvent(
  who: Address,
  to: Address,
  quoteRaw: BigInt
): Token__Repay {
  let tokenRepayEvent = changetype<Token__Repay>(newMockEvent())

  tokenRepayEvent.parameters = new Array()

  tokenRepayEvent.parameters.push(
    new ethereum.EventParam("who", ethereum.Value.fromAddress(who))
  )
  tokenRepayEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )
  tokenRepayEvent.parameters.push(
    new ethereum.EventParam(
      "quoteRaw",
      ethereum.Value.fromUnsignedBigInt(quoteRaw)
    )
  )

  return tokenRepayEvent
}

export function createToken__SwapEvent(
  from: Address,
  quoteInRaw: BigInt,
  tokenIn: BigInt,
  quoteOutRaw: BigInt,
  tokenOut: BigInt,
  to: Address
): Token__Swap {
  let tokenSwapEvent = changetype<Token__Swap>(newMockEvent())

  tokenSwapEvent.parameters = new Array()

  tokenSwapEvent.parameters.push(
    new ethereum.EventParam("from", ethereum.Value.fromAddress(from))
  )
  tokenSwapEvent.parameters.push(
    new ethereum.EventParam(
      "quoteInRaw",
      ethereum.Value.fromUnsignedBigInt(quoteInRaw)
    )
  )
  tokenSwapEvent.parameters.push(
    new ethereum.EventParam(
      "tokenIn",
      ethereum.Value.fromUnsignedBigInt(tokenIn)
    )
  )
  tokenSwapEvent.parameters.push(
    new ethereum.EventParam(
      "quoteOutRaw",
      ethereum.Value.fromUnsignedBigInt(quoteOutRaw)
    )
  )
  tokenSwapEvent.parameters.push(
    new ethereum.EventParam(
      "tokenOut",
      ethereum.Value.fromUnsignedBigInt(tokenOut)
    )
  )
  tokenSwapEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )

  return tokenSwapEvent
}

export function createToken__SyncReservesEvent(
  reserveRealQuoteWad: BigInt,
  reserveVirtQuoteWad: BigInt,
  reserveTokenAmt: BigInt
): Token__SyncReserves {
  let tokenSyncReservesEvent = changetype<Token__SyncReserves>(newMockEvent())

  tokenSyncReservesEvent.parameters = new Array()

  tokenSyncReservesEvent.parameters.push(
    new ethereum.EventParam(
      "reserveRealQuoteWad",
      ethereum.Value.fromUnsignedBigInt(reserveRealQuoteWad)
    )
  )
  tokenSyncReservesEvent.parameters.push(
    new ethereum.EventParam(
      "reserveVirtQuoteWad",
      ethereum.Value.fromUnsignedBigInt(reserveVirtQuoteWad)
    )
  )
  tokenSyncReservesEvent.parameters.push(
    new ethereum.EventParam(
      "reserveTokenAmt",
      ethereum.Value.fromUnsignedBigInt(reserveTokenAmt)
    )
  )

  return tokenSyncReservesEvent
}

export function createToken__TreasuryFeeEvent(
  to: Address,
  quoteRaw: BigInt,
  tokenAmt: BigInt
): Token__TreasuryFee {
  let tokenTreasuryFeeEvent = changetype<Token__TreasuryFee>(newMockEvent())

  tokenTreasuryFeeEvent.parameters = new Array()

  tokenTreasuryFeeEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )
  tokenTreasuryFeeEvent.parameters.push(
    new ethereum.EventParam(
      "quoteRaw",
      ethereum.Value.fromUnsignedBigInt(quoteRaw)
    )
  )
  tokenTreasuryFeeEvent.parameters.push(
    new ethereum.EventParam(
      "tokenAmt",
      ethereum.Value.fromUnsignedBigInt(tokenAmt)
    )
  )

  return tokenTreasuryFeeEvent
}

export function createTransferEvent(
  from: Address,
  to: Address,
  value: BigInt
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
    new ethereum.EventParam("value", ethereum.Value.fromUnsignedBigInt(value))
  )

  return transferEvent
}
