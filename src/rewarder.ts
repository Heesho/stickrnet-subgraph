import {
  Rewarder__Deposited as Rewarder__DepositedEvent,
  Rewarder__RewardAdded as Rewarder__RewardAddedEvent,
  Rewarder__RewardNotified as Rewarder__RewardNotifiedEvent,
  Rewarder__RewardPaid as Rewarder__RewardPaidEvent,
  Rewarder__Withdrawn as Rewarder__WithdrawnEvent,
} from "../generated/Rewarder/Rewarder";
import {} from "../generated/schema";

export function handleRewarder__Deposited(
  event: Rewarder__DepositedEvent
): void {}

export function handleRewarder__RewardAdded(
  event: Rewarder__RewardAddedEvent
): void {}

export function handleRewarder__RewardNotified(
  event: Rewarder__RewardNotifiedEvent
): void {}

export function handleRewarder__RewardPaid(
  event: Rewarder__RewardPaidEvent
): void {}

export function handleRewarder__Withdrawn(
  event: Rewarder__WithdrawnEvent
): void {}
