import { BigInt, BigDecimal } from "@graphprotocol/graph-ts";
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
} from "../generated/templates/Content/Content";
import {
  Content,
  ContentPosition,
  Directory,
  Moderator,
  Token,
  TokenPosition,
  User,
  Collect,
  ContentDayData,
  ContentMinuteData,
  ContentHourData,
} from "../generated/schema";
import {
  ADDRESS_ZERO,
  CONTENT_INIT_PRICE,
  CORE_ADDRESS,
  ONE_BI,
  ZERO_BD,
  ZERO_BI,
} from "./constants";
import { convertTokenToDecimal } from "./helpers";

export function handleApproval(event: ApprovalEvent): void {}

export function handleApprovalForAll(event: ApprovalForAllEvent): void {}

export function handleBatchMetadataUpdate(
  event: BatchMetadataUpdateEvent
): void {}

export function handleContent__Approved(event: Content__ApprovedEvent): void {
  let content = Content.load(event.address.toHexString())!;
  let contentPosition = ContentPosition.load(
    content.token + "-" + event.params.tokenId.toString()
  )!;
  contentPosition.isApproved = true;
  contentPosition.save();
}

export function handleContent__Created(event: Content__CreatedEvent): void {
  let userWho = User.load(event.params.who.toHexString());
  if (!userWho) {
    userWho = new User(event.params.who.toHexString());
    userWho.txCount = ZERO_BI;
    userWho.referrer = ADDRESS_ZERO;
  }
  userWho.txCount = userWho.txCount.plus(ONE_BI);
  userWho.save();

  let userTo = User.load(event.params.to.toHexString());
  if (!userTo) {
    userTo = new User(event.params.to.toHexString());
    userTo.txCount = ZERO_BI;
    userTo.referrer = ADDRESS_ZERO;
    userTo.save();
  }

  let directory = Directory.load(CORE_ADDRESS)!;
  directory.contents = directory.contents.plus(ONE_BI);
  directory.txCount = directory.txCount.plus(ONE_BI);
  directory.save();

  let content = Content.load(event.address.toHexString())!;
  let token = Token.load(content.token)!;
  token.contents = token.contents.plus(ONE_BI);
  token.txCount = token.txCount.plus(ONE_BI);
  token.save();

  let contentPosition = new ContentPosition(
    content.token + "-" + event.params.tokenId.toString()
  );
  contentPosition.tokenId = event.params.tokenId;
  contentPosition.token = content.token;
  contentPosition.creator = userTo.id;
  contentPosition.owner = userTo.id;
  contentPosition.uri = event.params.uri;
  if (token.isModerated) {
    contentPosition.isApproved = false;
  } else {
    contentPosition.isApproved = true;
  }
  contentPosition.collectCount = ZERO_BI;
  contentPosition.epochId = ZERO_BI;
  contentPosition.startTime = event.block.timestamp;
  contentPosition.initPrice = CONTENT_INIT_PRICE;
  contentPosition.save();

  let tokenPosition = TokenPosition.load(token.id + "-" + userTo.id);
  if (tokenPosition == null) {
    tokenPosition = new TokenPosition(token.id + "-" + userTo.id);
    tokenPosition.token = token.id;
    tokenPosition.user = userTo.id;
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
  tokenPosition.contentCreated = tokenPosition.contentCreated.plus(ONE_BI);
  tokenPosition.save();
}

export function handleContent__Collected(event: Content__CollectedEvent): void {
  let directory = Directory.load(CORE_ADDRESS)!;
  directory.collectVolume = directory.collectVolume.plus(
    convertTokenToDecimal(event.params.price, BigInt.fromI32(6))
  );
  directory.txCount = directory.txCount.plus(ONE_BI);
  directory.save();

  let userWho = User.load(event.params.who.toHexString());
  if (!userWho) {
    userWho = new User(event.params.who.toHexString());
    userWho.txCount = ZERO_BI;
    userWho.referrer = ADDRESS_ZERO;
  }
  userWho.txCount = userWho.txCount.plus(ONE_BI);
  userWho.save();

  let userTo = User.load(event.params.to.toHexString());
  if (!userTo) {
    userTo = new User(event.params.to.toHexString());
    userTo.txCount = ZERO_BI;
    userTo.referrer = ADDRESS_ZERO;
    userTo.save();
  }

  let content = Content.load(event.address.toHexString())!;
  let token = Token.load(content.token)!;
  token.txCount = token.txCount.plus(ONE_BI);
  token.collectVolume = token.collectVolume.plus(
    convertTokenToDecimal(event.params.price, BigInt.fromI32(6))
  );
  token.creatorEarned = token.creatorEarned.plus(
    convertTokenToDecimal(event.params.price, BigInt.fromI32(6)).times(
      BigDecimal.fromString("0.05")
    )
  );
  token.holderEarned = token.holderEarned.plus(
    convertTokenToDecimal(event.params.price, BigInt.fromI32(6)).times(
      BigDecimal.fromString("0.05")
    )
  );
  token.collectorSpent = token.collectorSpent.plus(
    convertTokenToDecimal(event.params.price, BigInt.fromI32(6))
  );
  token.collectorEarned = token.collectorEarned.plus(
    convertTokenToDecimal(event.params.price, BigInt.fromI32(6)).times(
      BigDecimal.fromString("0.9")
    )
  );
  token.save();

  let creatorTokenPosition = TokenPosition.load(token.id + "-" + userTo.id)!;
  creatorTokenPosition.contentCreatedCollects =
    creatorTokenPosition.contentCreatedCollects.plus(ONE_BI);
  creatorTokenPosition.creatorEarned = creatorTokenPosition.creatorEarned.plus(
    convertTokenToDecimal(event.params.price, BigInt.fromI32(6)).times(
      BigDecimal.fromString("0.05")
    )
  );
  creatorTokenPosition.save();

  let contentPosition = ContentPosition.load(
    content.token + "-" + event.params.tokenId.toString()
  )!;
  let prevOwnerTokenPosition = TokenPosition.load(
    token.id + "-" + contentPosition.owner
  )!;
  prevOwnerTokenPosition.collectorEarned =
    prevOwnerTokenPosition.collectorEarned.plus(
      convertTokenToDecimal(event.params.price, BigInt.fromI32(6)).times(
        BigDecimal.fromString("0.9")
      )
    );
  prevOwnerTokenPosition.save();

  let newOwnerTokenPosition = TokenPosition.load(token.id + "-" + userTo.id)!;
  newOwnerTokenPosition.collectorSpent =
    newOwnerTokenPosition.collectorSpent.plus(
      convertTokenToDecimal(event.params.price, BigInt.fromI32(6))
    );
  newOwnerTokenPosition.save();

  contentPosition.owner = userTo.id;
  contentPosition.collectCount = contentPosition.collectCount.plus(ONE_BI);
  contentPosition.epochId = event.params.epochId;
  contentPosition.startTime = event.block.timestamp;
  let doubledPrice = convertTokenToDecimal(
    event.params.price,
    BigInt.fromI32(6)
  ).times(BigDecimal.fromString("2"));
  if (doubledPrice.lt(CONTENT_INIT_PRICE)) {
    contentPosition.initPrice = CONTENT_INIT_PRICE;
  } else {
    contentPosition.initPrice = doubledPrice;
  }
  contentPosition.save();

  let collect = Collect.load(
    content.token +
      "-" +
      event.params.tokenId.toString() +
      "-" +
      event.params.epochId.toString()
  );
  if (collect == null) {
    collect = new Collect(
      content.token +
        "-" +
        event.params.tokenId.toString() +
        "-" +
        event.params.epochId.toString()
    );
    collect.token = content.token;
    collect.creator = contentPosition.creator.toString();
    collect.prevOwner = contentPosition.owner.toString();
    collect.user = userTo.id.toString();
    collect.tokenId = event.params.tokenId;
    collect.epochId = event.params.epochId;
    collect.uri = contentPosition.uri;
    collect.blockNumber = event.block.number;
    collect.timestamp = event.block.timestamp;
    collect.buyPrice = convertTokenToDecimal(
      event.params.price,
      BigInt.fromI32(6)
    );
    collect.sellPrice = ZERO_BD;
    collect.save();
  }

  let prevCollect = Collect.load(
    content.token +
      "-" +
      event.params.tokenId.toString() +
      "-" +
      event.params.epochId.minus(ONE_BI).toString()
  );
  if (prevCollect != null) {
    prevCollect.sellPrice = collect.buyPrice.times(
      BigDecimal.fromString("0.9")
    );
    prevCollect.save();
  }

  let timestamp = event.block.timestamp.toI32();

  let dayIndex = timestamp / 86400;
  let dayStartTimestamp = dayIndex * 86400;
  let dayContentId = token.id + "-" + dayIndex.toString();
  let dayContent = ContentDayData.load(dayContentId);
  if (dayContent == null) {
    dayContent = new ContentDayData(dayContentId);
    dayContent.token = token.id;
    dayContent.timestamp = BigInt.fromI32(dayStartTimestamp);
    dayContent.volume = ZERO_BD;
  }
  dayContent.volume = dayContent.volume.plus(collect.buyPrice);
  dayContent.save();

  let hourIndex = timestamp / 3600;
  let hourStartTimestamp = hourIndex * 3600;
  let hourContentId = token.id + "-" + hourIndex.toString();
  let hourContent = ContentHourData.load(hourContentId);
  if (hourContent == null) {
    hourContent = new ContentHourData(hourContentId);
    hourContent.token = token.id;
    hourContent.timestamp = BigInt.fromI32(hourStartTimestamp);
    hourContent.volume = ZERO_BD;
  }
  hourContent.volume = hourContent.volume.plus(collect.buyPrice);
  hourContent.save();

  let minuteIndex = timestamp / 60;
  let minuteStartTimestamp = minuteIndex * 60;
  let minuteContentId = token.id + "-" + minuteIndex.toString();
  let minuteContent = ContentMinuteData.load(minuteContentId);
  if (minuteContent == null) {
    minuteContent = new ContentMinuteData(minuteContentId);
    minuteContent.token = token.id;
    minuteContent.timestamp = BigInt.fromI32(minuteStartTimestamp);
    minuteContent.volume = ZERO_BD;
  }
  minuteContent.volume = minuteContent.volume.plus(collect.buyPrice);
  minuteContent.save();
}

export function handleContent__IsModeratedSet(
  event: Content__IsModeratedSetEvent
): void {
  let content = Content.load(event.address.toHexString())!;
  let token = Token.load(content.token)!;
  token.isModerated = event.params.isModerated;
  token.save();
}

export function handleContent__ModeratorsSet(
  event: Content__ModeratorsSetEvent
): void {
  let user = User.load(event.params.account.toHexString());
  if (user == null) {
    user = new User(event.params.account.toHexString());
    user.txCount = ZERO_BI;
    user.referrer = ADDRESS_ZERO;
    user.save();
  }

  let content = Content.load(event.address.toHexString())!;
  let moderator = Moderator.load(
    content.token + "-" + event.params.account.toHexString()
  )!;
  if (moderator == null) {
    moderator = new Moderator(
      content.token + "-" + event.params.account.toHexString()
    );
    moderator.user = event.params.account.toString();
    moderator.token = content.token;
  }
  moderator.isModerator = event.params.isModerator;
  moderator.save();
}

export function handleContent__RewardAdded(
  event: Content__RewardAddedEvent
): void {}

export function handleContent__UriSet(event: Content__UriSetEvent): void {
  let content = Content.load(event.address.toHexString())!;
  let token = Token.load(content.token)!;
  token.uri = event.params.uri;
  token.save();
}

export function handleMetadataUpdate(event: MetadataUpdateEvent): void {}

export function handleOwnershipTransferred(
  event: OwnershipTransferredEvent
): void {
  let content = Content.load(event.address.toHexString());
  if (content != null) {
    let token = Token.load(content.token)!;

    let newOwner = User.load(event.params.newOwner.toHexString());
    if (newOwner == null) {
      newOwner = new User(event.params.newOwner.toHexString());
      newOwner.txCount = ZERO_BI;
      newOwner.referrer = ADDRESS_ZERO;
      newOwner.save();
    }

    token.owner = newOwner.id;
    token.save();
  }
}

export function handleTransfer(event: TransferEvent): void {}
