// SPDX-License-Identifier: MIT

pragma solidity ^0.8.28;

import "@openzeppelin/contracts/utils/Strings.sol";

contract dApp {

    enum Status {
        Available,
        OutOfStock
    }

    struct Update {
        string up;
    }

    struct lifecycle {
        mapping(uint256 => Update) update;
        uint256 count;
    }

    struct Item {
        string name;
        lifecycle LifeCycle;
        uint256 price;
        address currentOwner;
        Status availability; 
        uint256 timestamp;
        uint256 trendingScore;
        string image;
    }

    struct Stock {
        mapping(uint256 => Item) items;
        uint256 itemCount;
    }

    Stock stock;

    address public admin;

    uint256 decimalCount = 9;

    constructor() {
        admin = msg.sender;
    }

    modifier AdminOnly() {
        require(msg.sender == admin, "Admin only Operation!");
        _;
    }

    event ItemAdded(uint256 id, string name, uint256 price, uint256 time);
    event ItemPurchased(uint256 id, string name, address owner, uint256 price, uint256 time);
    event LifeCycleUpdte(uint256 id, string name, string _update, uint256 time);
    event PriceUpdate(uint256 id, string name, uint256 _update, uint256 time);
    event StatusUpdate(uint256 id, string name, Status _update, uint256 time);

    function toString(uint256 id) internal pure returns (string memory) {
        if (id == 0) {
            return "0";
        }
        uint256 x = id;
        uint256 digits;
        while (x != 0) {
            digits++;
            x /= 10;
        }
        bytes memory buffer = new bytes(digits);
        while (id != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint256(id % 10)));
            id /= 10;
        }
        return string(buffer);
    }

    function toDecimal(uint256 _value) internal view returns (string memory) {
        uint256 factor = 10 ** decimalCount;

        string memory intStr = toString(_value / factor);
        string memory decimalStr = toString(_value % factor);

        while (bytes(decimalStr).length < decimalCount) {
            decimalStr = string(abi.encodePacked("0", decimalStr));
        }

        return string(abi.encodePacked(intStr, ".", decimalStr));
    }
    
    function viewItems()
        public
        view
        returns (
            uint256[] memory itemIds,
            string[] memory names,
            uint256[] memory prices,
            uint256[] memory trendingScores,
            string[] memory imageNames,
            uint256[] memory timestamps,
            address[] memory owners,
            uint8[] memory statuses
        )
    {
        uint256 count = stock.itemCount;

        // Create arrays to hold the details
        itemIds = new uint256[](count);
        names = new string[](count);
        prices = new uint256[](count);
        trendingScores = new uint256[](count);
        imageNames = new string[](count);
        timestamps = new uint256[](count);
        owners = new address[](count);
        statuses = new uint8[](count);

        // Populate the arrays with item data
        for (uint256 i = 1; i <= count; i++) {
            itemIds[i - 1] = i; 
            names[i - 1] = stock.items[i].name;
            prices[i - 1] = stock.items[i].price;
            trendingScores[i - 1] = stock.items[i].trendingScore;
            imageNames[i - 1] = stock.items[i].image;
            timestamps[i - 1] = stock.items[i].timestamp;
            owners[i - 1] = stock.items[i].currentOwner;
            statuses[i - 1] = uint8(stock.items[i].availability);
        }

        return (itemIds, names, prices, trendingScores, imageNames, timestamps, owners, statuses);
    }

    function viewItemDetails(uint256 id)
        public
        view
        returns (
            string memory name,
            uint256 price,
            address owner,
            uint8 status,
            uint256 timestamp,
            uint256 trendingScore,
            string memory image
        )
    {
        require(id > 0 && id <= stock.itemCount, "Item does not exist");

        Item storage item = stock.items[id];
        name = item.name;
        price = item.price;
        owner = item.currentOwner;
        status = uint8(item.availability);
        timestamp = item.timestamp;
        trendingScore = item.trendingScore;
        image = item.image;

        return (name, price, owner, status, timestamp, trendingScore, image);
    }


    function _addLifecycle(uint256 id, string memory l) internal {
        uint256 count = stock.items[id].LifeCycle.count;
        stock.items[id].LifeCycle.update[count].up = l;
        stock.items[id].LifeCycle.count++;
    }

    function addLifecycle(uint256 id, string memory l) public AdminOnly {
        _addLifecycle(id, l);
    }

    function updateTrendingScore(uint256 id, uint256 score) public AdminOnly {
        require(score < 11,"Please keep score less than 10");
        stock.items[id].trendingScore = score;
    }

    function getTrendingItems() public view returns (uint256[] memory, string[] memory) {
        uint256 count = stock.itemCount;
        uint256[] memory ids = new uint256[](count);
        uint256[] memory scores = new uint256[](count);
        string[] memory names = new string[](count);

        for (uint256 i = 1; i <= count; i++) {
            ids[i - 1] = i;
            scores[i - 1] = stock.items[i].trendingScore;
            names[i - 1] = stock.items[i].name;
        }

        for (uint256 i = 0; i < count; i++) {
            for (uint256 j = i + 1; j < count; j++) {
                if (scores[i] < scores[j]) {
                    (scores[i], scores[j]) = (scores[j], scores[i]);
                    (ids[i], ids[j]) = (ids[j], ids[i]);
                    (names[i], names[j]) = (names[j], names[i]);
                }
            }
        }

        return (ids, names);
    }


    function viewLifeCycle(uint256 id) public view returns (string memory) {
        uint256 count = stock.items[id].LifeCycle.count;
        string memory l = "";
        string memory p = ", ";
        for (uint256 i = 0; i < count; i++) {
            l = string(abi.encodePacked(l, stock.items[id].LifeCycle.update[i].up, p));
        }
        return l;
    }

    function viewPrice(uint256 id) public view returns (string memory) {
        string memory error = "Item is currently unavailable";
        string memory eth = " Ether";
        if (stock.items[id].availability == Status.Available) {
            return string(abi.encodePacked(toDecimal(stock.items[id].price), eth));
        }
        return error;
    }



    function buyItem(uint256 id) payable public {
        require(stock.items[id].availability == Status.Available, "Item is currently unavailable");

        uint256 InWei = stock.items[id].price * 1 gwei;
        require(msg.value >= InWei, "Insufficient funds to purchase this item");

        stock.items[id].currentOwner = msg.sender;
        stock.items[id].availability = Status.OutOfStock;

        payable(msg.sender).transfer(msg.value - InWei);
        payable(admin).transfer(InWei);

        string memory st="Item sold to: ";
        st = string(abi.encodePacked(st, (Strings.toHexString(uint256(uint160(msg.sender)), 20))));
        _addLifecycle(id, st);


        emit ItemPurchased(id, stock.items[id].name, msg.sender, stock.items[id].price, block.timestamp);
    }

    function changeStatus(uint256 id, Status _status) public AdminOnly {
        stock.items[id].availability = _status;
        uint256 time = block.timestamp;
        emit StatusUpdate(id, stock.items[id].name, _status, time);
    }

    function changePrice(uint256 id, uint256 _price) public AdminOnly {
        stock.items[id].price = _price;
        uint256 time = block.timestamp;
        emit PriceUpdate(id, stock.items[id].name, _price, time);
    }
    

    function addItem(string memory _name, uint256 _price, string memory _image) public AdminOnly {
        stock.itemCount++;
        uint256 time = block.timestamp;

        Item storage _Item = stock.items[stock.itemCount];
        _Item.name = _name;
        _Item.price = _price;
        _Item.currentOwner = admin;
        _Item.availability = Status.Available;
        _Item.timestamp = time;
        _Item.image = _image;

        emit ItemAdded(stock.itemCount, _name, _price, time);
    }

}
