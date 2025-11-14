import {
  Approval as ApprovalEvent,
  DelegateChanged as DelegateChangedEvent,
  DelegateVotesChanged as DelegateVotesChangedEvent,
  EIP712DomainChanged as EIP712DomainChangedEvent,
  Token__Borrow as Token__BorrowEvent,
  Token__Burn as Token__BurnEvent,
  Token__BurnReserves as Token__BurnReservesEvent,
  Token__ContentFee as Token__ContentFeeEvent,
  Token__Heal as Token__HealEvent,
  Token__HealReserves as Token__HealReservesEvent,
  Token__ProviderFee as Token__ProviderFeeEvent,
  Token__Repay as Token__RepayEvent,
  Token__Swap as Token__SwapEvent,
  Token__SyncReserves as Token__SyncReservesEvent,
  Token__TreasuryFee as Token__TreasuryFeeEvent,
  Transfer as TransferEvent,
} from "../generated/Token/Token";
import {} from "../generated/schema";

export function handleApproval(event: ApprovalEvent): void {}

export function handleDelegateChanged(event: DelegateChangedEvent): void {}

export function handleDelegateVotesChanged(
  event: DelegateVotesChangedEvent
): void {}

export function handleEIP712DomainChanged(
  event: EIP712DomainChangedEvent
): void {}

export function handleToken__Borrow(event: Token__BorrowEvent): void {}

export function handleToken__Burn(event: Token__BurnEvent): void {}

export function handleToken__BurnReserves(
  event: Token__BurnReservesEvent
): void {}

export function handleToken__ContentFee(event: Token__ContentFeeEvent): void {}

export function handleToken__Heal(event: Token__HealEvent): void {}

export function handleToken__HealReserves(
  event: Token__HealReservesEvent
): void {}

export function handleToken__ProviderFee(
  event: Token__ProviderFeeEvent
): void {}

export function handleToken__Repay(event: Token__RepayEvent): void {}

export function handleToken__Swap(event: Token__SwapEvent): void {}

export function handleToken__SyncReserves(
  event: Token__SyncReservesEvent
): void {}

export function handleToken__TreasuryFee(
  event: Token__TreasuryFeeEvent
): void {}

export function handleTransfer(event: TransferEvent): void {}
