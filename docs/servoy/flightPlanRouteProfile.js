/**
 * Route + vertical weather profile for the AeroPlus Flightplan web app ("Show on map").
 *
 * The iOS app called the weather server directly (http://meteo.aeroplus.nl:81/weather/api).
 * A web app on https can't: that server is plain http and sends no CORS headers.
 * This endpoint just passes the request through, after the normal login check.
 *
 * Request (JSON, POST to .../AeroPlusAPI/flightPlanRouteProfile):
 *   { username, password, route: "2612150900 FVFA N0110A045 DCT FBKE", forecast: "1" }
 *   route = the FPL route message the iOS app sent: yyMMddHHmm DEP speed+level ROUTE DEST
 * Response: { "code": "ok", "xml": "<response code=\"200\" type=\"fcsts\"><route>…</route></response>" }
 *
 * Install: copy this .js and the .frm next to flightPlanRoutes in AeroPlusAPI/forms.
 *
 * @properties={typeid:24,uuid:"AABB2B25-B65F-4551-A0FF-4B6D8B10FBF9"}
 */
function ws_create(request) {
	var error = globals.getUserLoginError(request.username, request.password);
	if (error) {
		globals.logRequest("flightPlanRouteProfile - Error", plugins.serialize.toJSON(request));
		return error;
	}

	var contact = globals.getContactFoundSet();
	if (contact.enable_flight_plans != 1) {
		return globals.getMessageResponse("piper.api.message.flightPlanDisabled");
	}

	// Only characters that can appear in an ICAO route message.
	var route = String(request.route || "").toUpperCase().replace(/[^A-Z0-9\/ .]/g, " ").replace(/\s+/g, " ");
	route = utils.stringTrim(route);
	if (route.length < 12) {
		return { code: "error", message: "No route" };
	}

	// Same server as WEATHER_URL_GEOREFERENCE, /weather/api instead of /georeference/api.
	// The iOS app added ?username=… so the weather subscription is applied; without it the
	// route comes back without forecasts (empty <pf> elements).
	var url = globals.WEATHER_URL_GEOREFERENCE.replace("/georeference/api", "/weather/api")
		+ "?username=" + encodeURIComponent(request.username);
	var body = '<request type="fcsts" output="xml"><route>' + route + '</route></request>';

	var httpClient = plugins.http.createNewHttpClient();
	var post = httpClient.createPostRequest(url);
	post.setBodyContent(body, "text/xml");
	var response = post.executeRequest();

	if (!response || response.getStatusCode() != 200) {
		application.output("flightPlanRouteProfile: weather server answered " + (response ? response.getStatusCode() : "nothing"), LOGGINGLEVEL.WARNING);
		return { code: "error", message: "The weather server didn't answer" };
	}

	return { code: "ok", xml: response.getResponseBody() };
}
