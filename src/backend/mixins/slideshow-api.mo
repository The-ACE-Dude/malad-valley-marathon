import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import SlideshowLib "../lib/slideshow";
import Types "../types/slideshow";
import Common "../types/common";

mixin (state : SlideshowLib.State) {

  func requireAdmin(caller : Principal) {
    if (not caller.isController()) {
      Runtime.trap("Unauthorized");
    };
  };

  public shared query ({ caller = _ }) func getActiveSlides() : async [Types.SlideView] {
    SlideshowLib.listActiveSlides(state);
  };

  public shared ({ caller }) func adminGetAllSlides() : async [Types.SlideView] {
    requireAdmin(caller);
    SlideshowLib.listAllSlides(state);
  };

  public shared ({ caller }) func adminAddSlide(args : Types.AddSlideArgs) : async Types.SlideView {
    requireAdmin(caller);
    SlideshowLib.addSlide(state, args);
  };

  public shared ({ caller }) func adminRemoveSlide(id : Common.SlideId) : async Bool {
    requireAdmin(caller);
    SlideshowLib.removeSlide(state, id);
  };

  public shared ({ caller }) func adminUpdateSlide(args : Types.UpdateSlideArgs) : async ?Types.SlideView {
    requireAdmin(caller);
    SlideshowLib.updateSlide(state, args);
  };

  public shared ({ caller }) func adminReorderSlides(orderedIds : [Common.SlideId]) : async Bool {
    requireAdmin(caller);
    SlideshowLib.reorderSlides(state, orderedIds);
  };
};
