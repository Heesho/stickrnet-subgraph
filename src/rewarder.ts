import { BigInt } from "@graphprotocol/graph-ts";
import {
  Rewarder__Deposited as Rewarder__DepositedEvent,
  Rewarder__RewardAdded as Rewarder__RewardAddedEvent,
  Rewarder__RewardNotified as Rewarder__RewardNotifiedEvent,
  Rewarder__RewardPaid as Rewarder__RewardPaidEvent,
  Rewarder__Withdrawn as Rewarder__WithdrawnEvent,
} from "../generated/templates/Rewarder/Rewarder";
import { Directory, Rewarder, Token, TokenPosition } from "../generated/schema";
import { CORE_ADDRESS, ONE_BI, USDC_ADDRESS, ZERO_BI } from "./constants";
import { ZERO_BD } from "./constants";
import { convertTokenToDecimal } from "./helpers";

export function handleRewarder__Deposited(
  event: Rewarder__DepositedEvent
): void {
  let directory = Directory.load(CORE_ADDRESS)!;
  directory.contentValue = directory.contentValue.plus(
    convertTokenToDecimal(event.params.amount, BigInt.fromI32(6))
  );
  directory.save();

  let rewarder = Rewarder.load(event.address.toHexString())!;
  let token = Token.load(rewarder.token)!;
  token.contentValue = token.contentValue.plus(
    convertTokenToDecimal(event.params.amount, BigInt.fromI32(6))
  );
  token.save();

  let tokenPosition = TokenPosition.load(
    token.id + "-" + event.params.user.toHexString()
  );
  if (tokenPosition == null) {
    tokenPosition = new TokenPosition(
      token.id + "-" + event.params.user.toHexString()
    );
    tokenPosition.token = token.id;
    tokenPosition.user = event.params.user.toHexString();
    tokenPosition.balance = ZERO_BD;
    tokenPosition.debt = ZERO_BD;

    tokenPosition.contentCreated = ZERO_BI;
    tokenPosition.contentCreatedCollects = ZERO_BI;
    tokenPosition.creatorEarned = ZERO_BD;

    tokenPosition.contentOwned = ZERO_BI;
    tokenPosition.contentOwnedValue = ZERO_BD;
    tokenPosition.collectorSpent = ZERO_BD;
    tokenPosition.collectorEarned = ZERO_BD;

    tokenPosition.affiliateRevenueQuote = ZERO_BD;
    tokenPosition.affiliateRevenueToken = ZERO_BD;

    tokenPosition.contentRevenueQuote = ZERO_BD;
    tokenPosition.contentRevenueToken = ZERO_BD;
  }
  tokenPosition.contentOwned = tokenPosition.contentOwned.plus(ONE_BI);
  tokenPosition.contentOwnedValue = tokenPosition.contentOwnedValue.plus(
    convertTokenToDecimal(event.params.amount, BigInt.fromI32(6))
  );
  tokenPosition.save();
}

export function handleRewarder__RewardAdded(
  event: Rewarder__RewardAddedEvent
): void {}

export function handleRewarder__RewardNotified(
  event: Rewarder__RewardNotifiedEvent
): void {}

export function handleRewarder__RewardPaid(
  event: Rewarder__RewardPaidEvent
): void {
  let rewarder = Rewarder.load(event.address.toHexString())!;
  let tokenPosition = TokenPosition.load(
    rewarder.token + "-" + event.params.user.toHexString()
  );
  if (tokenPosition == null) {
    tokenPosition = new TokenPosition(
      rewarder.token + "-" + event.params.user.toHexString()
    );
    tokenPosition.token = rewarder.token;
    tokenPosition.user = event.params.user.toHexString();
    tokenPosition.balance = ZERO_BD;
    tokenPosition.debt = ZERO_BD;

    tokenPosition.contentCreated = ZERO_BI;
    tokenPosition.contentCreatedCollects = ZERO_BI;
    tokenPosition.creatorEarned = ZERO_BD;

    tokenPosition.contentOwned = ZERO_BI;
    tokenPosition.contentOwnedValue = ZERO_BD;
    tokenPosition.collectorSpent = ZERO_BD;
    tokenPosition.collectorEarned = ZERO_BD;

    tokenPosition.affiliateRevenueQuote = ZERO_BD;
    tokenPosition.affiliateRevenueToken = ZERO_BD;

    tokenPosition.contentRevenueQuote = ZERO_BD;
    tokenPosition.contentRevenueToken = ZERO_BD;
  }
  if (event.params.rewardsToken.toHexString() == USDC_ADDRESS) {
    tokenPosition.contentRevenueQuote = tokenPosition.contentRevenueQuote.plus(
      convertTokenToDecimal(event.params.reward, BigInt.fromI32(6))
    );
  } else {
    tokenPosition.contentRevenueToken = tokenPosition.contentRevenueToken.plus(
      convertTokenToDecimal(event.params.reward, BigInt.fromI32(18))
    );
  }
  tokenPosition.save();
}

export function handleRewarder__Withdrawn(
  event: Rewarder__WithdrawnEvent
): void {
  let directory = Directory.load(CORE_ADDRESS)!;
  directory.contentValue = directory.contentValue.minus(
    convertTokenToDecimal(event.params.amount, BigInt.fromI32(6))
  );
  directory.save();

  let rewarder = Rewarder.load(event.address.toHexString())!;
  let token = Token.load(rewarder.token)!;
  token.contentValue = token.contentValue.minus(
    convertTokenToDecimal(event.params.amount, BigInt.fromI32(6))
  );
  token.save();

  let tokenPosition = TokenPosition.load(
    token.id + "-" + event.params.user.toHexString()
  );
  if (tokenPosition == null) {
    tokenPosition = new TokenPosition(
      token.id + "-" + event.params.user.toHexString()
    );
    tokenPosition.token = token.id;
    tokenPosition.user = event.params.user.toHexString();
    tokenPosition.balance = ZERO_BD;
    tokenPosition.debt = ZERO_BD;

    tokenPosition.contentCreated = ZERO_BI;
    tokenPosition.contentCreatedCollects = ZERO_BI;
    tokenPosition.creatorEarned = ZERO_BD;

    tokenPosition.contentOwned = ZERO_BI;
    tokenPosition.contentOwnedValue = ZERO_BD;
    tokenPosition.collectorSpent = ZERO_BD;
    tokenPosition.collectorEarned = ZERO_BD;

    tokenPosition.affiliateRevenueQuote = ZERO_BD;
    tokenPosition.affiliateRevenueToken = ZERO_BD;

    tokenPosition.contentRevenueQuote = ZERO_BD;
    tokenPosition.contentRevenueToken = ZERO_BD;
  }
  tokenPosition.contentOwned = tokenPosition.contentOwned.minus(ONE_BI);
  tokenPosition.contentOwnedValue = tokenPosition.contentOwnedValue.minus(
    convertTokenToDecimal(event.params.amount, BigInt.fromI32(6))
  );
  tokenPosition.save();
}
