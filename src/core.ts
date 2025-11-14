import { BigInt, Bytes } from "@graphprotocol/graph-ts";
import {
  Core,
  Core__ContentFactorySet,
  Core__RewarderFactorySet,
  Core__SaleFactorySet,
  Core__TokenCreated,
  Core__TokenFactorySet,
  Core__TreasurySet,
  OwnershipTransferred,
} from "../generated/Core/Core";
import {} from "../generated/schema";

export function handleCore__ContentFactorySet(
  event: Core__ContentFactorySet
): void {}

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
