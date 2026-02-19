import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Set "mo:core/Set";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type StickerBundle = {
    id : Text;
    name : Text;
    description : Text;
    price : Nat;
    stickerIds : [Text];
  };

  type CartItem = {
    bundleId : Text;
    quantity : Nat;
  };

  type Cart = {
    items : [CartItem];
  };

  module StickerBundle {
    public func compare(bundle1 : StickerBundle, bundle2 : StickerBundle) : Order.Order {
      Text.compare(bundle1.id, bundle2.id);
    };
  };

  let bundles = Map.empty<Text, StickerBundle>();
  let carts = Map.empty<Principal, Cart>();

  public shared ({ caller }) func createBundle(id : Text, name : Text, description : Text, price : Nat, stickerIds : [Text]) : async () {
    if (bundles.containsKey(id)) {
      Runtime.trap("Bundle with this ID already exists");
    };

    let bundle : StickerBundle = {
      id;
      name;
      description;
      price;
      stickerIds;
    };

    bundles.add(id, bundle);
  };

  public query ({ caller }) func getBundle(id : Text) : async ?StickerBundle {
    bundles.get(id);
  };

  public query ({ caller }) func getAllBundles() : async [StickerBundle] {
    bundles.values().toArray().sort();
  };

  public shared ({ caller }) func updateBundle(id : Text, name : Text, description : Text, price : Nat, stickerIds : [Text]) : async () {
    switch (bundles.get(id)) {
      case (null) {
        Runtime.trap("Bundle not found");
      };
      case (?_) {
        let updatedBundle : StickerBundle = {
          id;
          name;
          description;
          price;
          stickerIds;
        };
        bundles.add(id, updatedBundle);
      };
    };
  };

  public shared ({ caller }) func deleteBundle(id : Text) : async () {
    if (not bundles.containsKey(id)) {
      Runtime.trap("Bundle not found");
    };
    bundles.remove(id);
  };

  public shared ({ caller }) func addToCart(bundleId : Text, quantity : Nat) : async () {
    switch (bundles.get(bundleId)) {
      case (null) {
        Runtime.trap("Bundle not found");
      };
      case (?_) {
        let currentCart = switch (carts.get(caller)) {
          case (null) { { items = [] } };
          case (?cart) { cart };
        };

        let updatedItems = currentCart.items.concat([{
          bundleId;
          quantity;
        }]);

        carts.add(caller, { items = updatedItems });
      };
    };
  };

  public query ({ caller }) func viewCart() : async Cart {
    switch (carts.get(caller)) {
      case (null) { { items = [] } };
      case (?cart) { cart };
    };
  };

  public shared ({ caller }) func checkout() : async () {
    switch (carts.get(caller)) {
      case (null) {
        Runtime.trap("Cart is empty");
      };
      case (?_) {
        carts.remove(caller);
      };
    };
  };
};
