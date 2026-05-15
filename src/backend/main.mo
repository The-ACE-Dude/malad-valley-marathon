import List "mo:core/List";
import Types "types/slideshow";
import SlideshowLib "lib/slideshow";
import SlideshowMixin "mixins/slideshow-api";

actor {
  let slides = List.empty<Types.Slide>();
  let slideshowCounter = { var nextId : Nat = 0 };
  let slideshowState : SlideshowLib.State = { slides; counter = slideshowCounter };

  include SlideshowMixin(slideshowState);
};

