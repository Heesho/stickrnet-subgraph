import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
import {
  Rewarder__Deposited,
  Rewarder__RewardAdded,
  Rewarder__RewardNotified,
  Rewarder__RewardPaid,
  Rewarder__Withdrawn
} from "../generated/Rewarder/Rewarder"

export function createRewarder__DepositedEvent(
  user: Address,
  amount: BigInt
): Rewarder__Deposited {
  let rewarderDepositedEvent = changetype<Rewarder__Deposited>(newMockEvent())

  rewarderDepositedEvent.parameters = new Array()

  rewarderDepositedEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  rewarderDepositedEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )

  return rewarderDepositedEvent
}

export function createRewarder__RewardAddedEvent(
  rewardToken: Address
): Rewarder__RewardAdded {
  let rewarderRewardAddedEvent =
    changetype<Rewarder__RewardAdded>(newMockEvent())

  rewarderRewardAddedEvent.parameters = new Array()

  rewarderRewardAddedEvent.parameters.push(
    new ethereum.EventParam(
      "rewardToken",
      ethereum.Value.fromAddress(rewardToken)
    )
  )

  return rewarderRewardAddedEvent
}

export function createRewarder__RewardNotifiedEvent(
  rewardToken: Address,
  reward: BigInt
): Rewarder__RewardNotified {
  let rewarderRewardNotifiedEvent =
    changetype<Rewarder__RewardNotified>(newMockEvent())

  rewarderRewardNotifiedEvent.parameters = new Array()

  rewarderRewardNotifiedEvent.parameters.push(
    new ethereum.EventParam(
      "rewardToken",
      ethereum.Value.fromAddress(rewardToken)
    )
  )
  rewarderRewardNotifiedEvent.parameters.push(
    new ethereum.EventParam("reward", ethereum.Value.fromUnsignedBigInt(reward))
  )

  return rewarderRewardNotifiedEvent
}

export function createRewarder__RewardPaidEvent(
  user: Address,
  rewardsToken: Address,
  reward: BigInt
): Rewarder__RewardPaid {
  let rewarderRewardPaidEvent = changetype<Rewarder__RewardPaid>(newMockEvent())

  rewarderRewardPaidEvent.parameters = new Array()

  rewarderRewardPaidEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  rewarderRewardPaidEvent.parameters.push(
    new ethereum.EventParam(
      "rewardsToken",
      ethereum.Value.fromAddress(rewardsToken)
    )
  )
  rewarderRewardPaidEvent.parameters.push(
    new ethereum.EventParam("reward", ethereum.Value.fromUnsignedBigInt(reward))
  )

  return rewarderRewardPaidEvent
}

export function createRewarder__WithdrawnEvent(
  user: Address,
  amount: BigInt
): Rewarder__Withdrawn {
  let rewarderWithdrawnEvent = changetype<Rewarder__Withdrawn>(newMockEvent())

  rewarderWithdrawnEvent.parameters = new Array()

  rewarderWithdrawnEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  rewarderWithdrawnEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )

  return rewarderWithdrawnEvent
}
