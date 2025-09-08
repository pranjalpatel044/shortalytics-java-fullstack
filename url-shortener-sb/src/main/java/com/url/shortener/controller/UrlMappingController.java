package com.url.shortener.controller;

import com.url.shortener.dtos.ClickEventDTO;
import com.url.shortener.dtos.UrlMappingDTO;
import com.url.shortener.models.User;
import com.url.shortener.service.UrlMappingService;
import com.url.shortener.service.UserService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/urls")
@AllArgsConstructor
public class UrlMappingController {
    private UrlMappingService urlMappingService;
    private UserService userService;

    @PostMapping("/shorten")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<UrlMappingDTO> createShortUrl(@RequestBody
                                                        Map<String, String> request,
                                                        Principal principal){
        String originalUrl = request.get("originalUrl");
        User user = userService.findByUsername(principal.getName());
        UrlMappingDTO urlMappingDTO = urlMappingService.createShortUrl(originalUrl, user);
        return ResponseEntity.ok(urlMappingDTO);
    }

    @GetMapping("/myurls")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<List<UrlMappingDTO>> getUserUrls(Principal principal){
        User user = userService.findByUsername(principal.getName());
       List<UrlMappingDTO> urls = urlMappingService.getUrlsByUser(user);
       return ResponseEntity.ok(urls);
    }

    @GetMapping("/analytics/{shortUrl}")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> getUrlAnalytics(
            @PathVariable String shortUrl,
            @RequestParam("startDate") String startDate,
            @RequestParam("endDate") String endDate) {

        try {
            DateTimeFormatter formatter = DateTimeFormatter.ISO_LOCAL_DATE_TIME;  // Expected format: 2025-06-01T00:00:00
            LocalDateTime start = LocalDateTime.parse(startDate.trim(), formatter);
            LocalDateTime end = LocalDateTime.parse(endDate.trim(), formatter);

            List<ClickEventDTO> clickEventDTOS = urlMappingService.getClickEventByDate(shortUrl, start, end);
            return ResponseEntity.ok(clickEventDTOS);

        } catch (DateTimeParseException e) {
            return ResponseEntity
                    .badRequest()
                    .body("Invalid date format. Expected format is: yyyy-MM-ddTHH:mm:ss (e.g. 2025-06-01T00:00:00)");
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("An error occurred while fetching analytics: " + e.getMessage());
        }
    }

    @GetMapping("/totalClicks")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> getTotalClicksByDate(
            Principal principal,
            @RequestParam("startDate") String startDate,
            @RequestParam("endDate") String endDate) {

        DateTimeFormatter formatter = DateTimeFormatter.ISO_LOCAL_DATE_TIME; // Expected: 2025-06-01T00:00:00

        try {
            // Trim to remove newline or space issues
            LocalDateTime start = LocalDateTime.parse(startDate.trim(), formatter);
            LocalDateTime end = LocalDateTime.parse(endDate.trim(), formatter);
            // Get authenticated user
            User user = userService.findByUsername(principal.getName());
            // Fetch total clicks grouped by date
            Map<LocalDate, Long> totalClicks = urlMappingService.getTotalClicksByUserAndDate(user, start, end);
            return ResponseEntity.ok(totalClicks);

        }  catch (DateTimeParseException e) {
            return ResponseEntity.badRequest()
                    .body("Invalid date format. Please use 'yyyy-MM-ddTHH:mm:ss' format like 2025-06-01T00:00:00");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Something went wrong while fetching total clicks: " + e.getMessage());
        }
    }


}
