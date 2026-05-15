import Common "common";

module {
  public type MediaType = { #image; #video };

  // Internal mutable record stored in the canister
  public type Slide = {
    id : Common.SlideId;
    var title : ?Text;
    var mediaUrl : Text;
    var mediaType : MediaType;
    var order : Nat;
    var active : Bool;
    createdAt : Common.Timestamp;
  };

  // Shared (immutable) record returned to callers
  public type SlideView = {
    id : Common.SlideId;
    title : ?Text;
    mediaUrl : Text;
    mediaType : MediaType;
    order : Nat;
    active : Bool;
    createdAt : Common.Timestamp;
  };

  public type AddSlideArgs = {
    title : ?Text;
    mediaUrl : Text;
    mediaType : MediaType;
    order : Nat;
  };

  public type UpdateSlideArgs = {
    id : Common.SlideId;
    title : ?Text;
    mediaUrl : ?Text;
    mediaType : ?MediaType;
    order : ?Nat;
    active : ?Bool;
  };
};
