import List "mo:core/List";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Types "../types/slideshow";
import Common "../types/common";

module {
  public type State = {
    slides : List.List<Types.Slide>;
    counter : { var nextId : Common.SlideId };
  };

  func toView(slide : Types.Slide) : Types.SlideView = {
    id = slide.id;
    title = slide.title;
    mediaUrl = slide.mediaUrl;
    mediaType = slide.mediaType;
    order = slide.order;
    active = slide.active;
    createdAt = slide.createdAt;
  };

  func compareByOrder(a : Types.Slide, b : Types.Slide) : Order.Order {
    if (a.order < b.order) #less
    else if (a.order > b.order) #greater
    else #equal;
  };

  public func listActiveSlides(state : State) : [Types.SlideView] {
    let active = state.slides.filter(func(s) { s.active });
    let sorted = active.sort(compareByOrder);
    sorted.toArray().map<Types.Slide, Types.SlideView>(func(s) { toView(s) });
  };

  public func listAllSlides(state : State) : [Types.SlideView] {
    let sorted = state.slides.sort(compareByOrder);
    sorted.toArray().map<Types.Slide, Types.SlideView>(func(s) { toView(s) });
  };

  public func addSlide(state : State, args : Types.AddSlideArgs) : Types.SlideView {
    let id = state.counter.nextId;
    state.counter.nextId += 1;
    let slide : Types.Slide = {
      id;
      var title = args.title;
      var mediaUrl = args.mediaUrl;
      var mediaType = args.mediaType;
      var order = args.order;
      var active = true;
      createdAt = 0;
    };
    state.slides.add(slide);
    toView(slide);
  };

  public func removeSlide(state : State, id : Common.SlideId) : Bool {
    let before = state.slides.size();
    let filtered = state.slides.filter(func(s) { s.id != id });
    state.slides.clear();
    state.slides.addAll(filtered.values());
    state.slides.size() < before;
  };

  public func updateSlide(state : State, args : Types.UpdateSlideArgs) : ?Types.SlideView {
    var found : ?Types.Slide = null;
    state.slides.forEach(func(s) {
      if (s.id == args.id) {
        switch (args.title) { case (?t) { s.title := ?t }; case null {} };
        switch (args.mediaUrl) { case (?u) { s.mediaUrl := u }; case null {} };
        switch (args.mediaType) { case (?mt) { s.mediaType := mt }; case null {} };
        switch (args.order) { case (?o) { s.order := o }; case null {} };
        switch (args.active) { case (?a) { s.active := a }; case null {} };
        found := ?s;
      };
    });
    switch (found) {
      case (?s) { ?toView(s) };
      case null { null };
    };
  };

  public func reorderSlides(state : State, orderedIds : [Common.SlideId]) : Bool {
    for ((i, id) in orderedIds.values().enumerate()) {
      state.slides.forEach(func(s) {
        if (s.id == id) { s.order := i };
      });
    };
    true;
  };
};
