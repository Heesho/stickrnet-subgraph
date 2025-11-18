import { BigInt, Bytes } from "@graphprotocol/graph-ts";
import {
  Token as TokenTemplate,
  Content as ContentTemplate,
  Rewarder as RewarderTemplate,
} from "../generated/templates";
import {
  Core__ContentFactorySet,
  Core__RewarderFactorySet,
  Core__SaleFactorySet,
  Core__TokenCreated,
  Core__TokenFactorySet,
  Core__TreasurySet,
  OwnershipTransferred,
} from "../generated/Core/Core";
import {
  Content,
  Directory,
  Rewarder,
  Token,
  TokenPosition,
} from "../generated/schema";
import {
  CORE_ADDRESS,
  INITIAL_LIQUIDITY,
  INITIAL_MARKET_CAP,
  INITIAL_PRICE,
  INITIAL_QUOTE_VIRT_RESERVE,
  INITIAL_TOKEN_RESERVE,
  INITIAL_TOTAL_SUPPLY,
  ONE_BI,
  ZERO_BD,
  ZERO_BI,
} from "./constants";

export function handleCore__ContentFactorySet(
  event: Core__ContentFactorySet
): void {}

export function handleCore__RewarderFactorySet(
  event: Core__RewarderFactorySet
): void {}

export function handleCore__SaleFactorySet(event: Core__SaleFactorySet): void {}

export function handleCore__TokenCreated(event: Core__TokenCreated): void {
  let directory = Directory.load(CORE_ADDRESS);
  if (directory == null) {
    directory = new Directory(CORE_ADDRESS);
    directory.index = ZERO_BI;
    directory.txCount = ZERO_BI;
    directory.swapVolume = ZERO_BD;
    directory.liquidity = ZERO_BD;
    directory.contents = ZERO_BI;
    directory.contentValue = ZERO_BD;
    directory.collectVolume = ZERO_BD;
  }
  directory.index = directory.index.plus(ONE_BI);
  directory.txCount = directory.txCount.plus(ONE_BI);
  directory.liquidity = directory.liquidity.plus(INITIAL_LIQUIDITY);
  directory.save();

  TokenTemplate.create(event.params.token);
  let token = Token.load(event.params.token.toHexString());
  if (token == null) {
    token = new Token(event.params.token.toHexString());
    token.name = event.params.name;
    token.symbol = event.params.symbol;
    token.uri = event.params.uri;
    token.owner = event.params.owner.toHexString();

    token.txCount = ZERO_BI;
    token.swapVolume = ZERO_BD;
    token.liquidity = INITIAL_LIQUIDITY;
    token.totalSupply = INITIAL_TOTAL_SUPPLY;
    token.marketCap = INITIAL_MARKET_CAP;
    token.quoteVirtReserve = INITIAL_QUOTE_VIRT_RESERVE;
    token.quoteRealReserve = ZERO_BD;
    token.tokenReserve = INITIAL_TOKEN_RESERVE;
    token.marketPrice = INITIAL_PRICE;
    token.floorPrice = INITIAL_PRICE;
    token.holders = ZERO_BI;

    token.contents = ZERO_BI;
    token.contentValue = ZERO_BD;
    token.collectVolume = ZERO_BD;

    token.creatorEarned = ZERO_BD;
    token.holderEarned = ZERO_BD;

    token.collectorSpent = ZERO_BD;
    token.collectorEarned = ZERO_BD;

    token.holderRevenueQuote = ZERO_BD;
    token.holderRevenueToken = ZERO_BD;

    token.treasuryRevenueQuote = ZERO_BD;
    token.treasuryRevenueToken = ZERO_BD;

    token.contentRevenueQuote = ZERO_BD;
    token.contentRevenueToken = ZERO_BD;

    token.createdAtTimestamp = event.block.timestamp;
    token.createdAtBlockNumber = event.block.number;

    token.isModerated = event.params.isModerated;
  }
  token.txCount = token.txCount.plus(ONE_BI);
  token.save();

  ContentTemplate.create(event.params.content);
  let content = Content.load(event.params.content.toHexString());
  if (content == null) {
    content = new Content(event.params.content.toHexString());
  }
  content.token = event.params.token.toHexString();
  content.save();

  RewarderTemplate.create(event.params.rewarder);
  let rewarder = Rewarder.load(event.params.rewarder.toHexString());
  if (rewarder == null) {
    rewarder = new Rewarder(event.params.rewarder.toHexString());
    rewarder.token = event.params.token.toHexString();
  }
  rewarder.save();

  let tokenPosition = TokenPosition.load(
    event.params.token.toHexString() + "-" + event.params.owner.toHexString()
  );
  if (tokenPosition == null) {
    tokenPosition = new TokenPosition(
      event.params.token.toHexString() + "-" + event.params.owner.toHexString()
    );
    tokenPosition.token = event.params.token.toHexString();
    tokenPosition.user = event.params.owner.toHexString();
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
  tokenPosition.save();
}

export function handleCore__TokenFactorySet(
  event: Core__TokenFactorySet
): void {}

export function handleCore__TreasurySet(event: Core__TreasurySet): void {}

export function handleOwnershipTransferred(event: OwnershipTransferred): void {}
