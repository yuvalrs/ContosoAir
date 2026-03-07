const AirportsRepository = require('../repositories').AirportsRepository;
const DestinationsRepository =  require('../repositories').DestinationsRepository;
const DealsRepository = require('../repositories').DealsRepository;
const BookRepository = require('../repositories').BookRepository;
const FlightsRepository = require('../repositories').FlightsRepository;

const _PriceService = require('./price.service');
const _NavbarService = require('./navbar.service');
const _AirportsService = require('./airports.service');
const _DateService = require('./date.service');
const _BookFormService = require('./book.form.service');
const _BookService = require('./book.service');
const _DealsService = require('./deals.service');
const _FlightsService = require('./flights.service');

let priceService = null;
let navbarService = null;
let airportsService = null;
let dateService = null;
let bookFormService = null;
let bookService = null;
let dealsService = null;
let flightsService = null;

const PriceService = () => {
    if (!priceService) priceService = new _PriceService();
    return priceService;
};
const NavbarService = () => {
    if (!navbarService) navbarService = new _NavbarService();
    return navbarService;
};
const AirportsService = () => {
    if (!airportsService) airportsService = new _AirportsService(AirportsRepository());
    return airportsService;
};
const DateService = () => {
    if (!dateService) dateService = new _DateService(PriceService());
    return dateService;
};
const BookFormService = () => {
    if (!bookFormService) bookFormService = new _BookFormService(AirportsService());
    return bookFormService;
};
const BookService = () => {
    if (!bookService) bookService = new _BookService(BookRepository(), AirportsService());
    return bookService;
};
const DealsService = () => {
    if (!dealsService) dealsService = new _DealsService(DestinationsRepository(), DealsRepository(), AirportsService());
    return dealsService;
};
const FlightsService = () => {
    if (!flightsService) flightsService = new _FlightsService(FlightsRepository(), AirportsService(), PriceService());
    return flightsService;
};

module.exports = {
    PriceService,
    NavbarService,
    AirportsService,
    DateService,
    BookFormService,
    BookService,
    DealsService,
    FlightsService
};