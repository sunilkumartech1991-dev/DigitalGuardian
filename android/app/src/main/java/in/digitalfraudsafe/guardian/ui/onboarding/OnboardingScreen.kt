package `in`.digitalfraudsafe.guardian.ui.onboarding

import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import `in`.digitalfraudsafe.guardian.R
import `in`.digitalfraudsafe.guardian.ui.components.DgPrimaryButton
import `in`.digitalfraudsafe.guardian.ui.theme.DgBlue
import `in`.digitalfraudsafe.guardian.ui.theme.DgIndigo
import kotlinx.coroutines.launch

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun OnboardingScreen(onComplete: () -> Unit) {
    val pages = listOf(
        R.string.onboarding_1_title to R.string.onboarding_1_body,
        R.string.onboarding_2_title to R.string.onboarding_2_body,
        R.string.onboarding_3_title to R.string.onboarding_3_body,
    )
    val pagerState = rememberPagerState(pageCount = { pages.size })
    val scope = rememberCoroutineScope()

    Column(
        modifier = Modifier.fillMaxSize().padding(24.dp),
        verticalArrangement = Arrangement.SpaceBetween,
    ) {
        TextButton(onClick = onComplete, modifier = Modifier.align(Alignment.End)) {
            Text(stringResource(R.string.skip))
        }

        HorizontalPager(state = pagerState, modifier = Modifier.weight(1f)) { page ->
            val (title, body) = pages[page]
            Column(
                modifier = Modifier.fillMaxSize(),
                verticalArrangement = Arrangement.Center,
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Box(
                    modifier = Modifier
                        .size(72.dp)
                        .clip(CircleShape)
                        .background(DgBlue.copy(alpha = 0.15f)),
                )
                Spacer(Modifier.height(24.dp))
                Text(
                    stringResource(title),
                    style = MaterialTheme.typography.headlineMedium,
                    textAlign = TextAlign.Center,
                    fontWeight = FontWeight.Bold,
                )
                Spacer(Modifier.height(12.dp))
                Text(
                    stringResource(body),
                    style = MaterialTheme.typography.bodyLarge,
                    textAlign = TextAlign.Center,
                    color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.8f),
                )
            }
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.Center,
        ) {
            pages.indices.forEach { i ->
                Box(
                    modifier = Modifier
                        .padding(4.dp)
                        .size(if (pagerState.currentPage == i) 10.dp else 8.dp)
                        .clip(CircleShape)
                        .background(if (pagerState.currentPage == i) DgIndigo else DgBlue.copy(alpha = 0.3f)),
                )
            }
        }

        Spacer(Modifier.height(16.dp))

        if (pagerState.currentPage < pages.lastIndex) {
            DgPrimaryButton(
                text = stringResource(R.string.next),
                onClick = { scope.launch { pagerState.animateScrollToPage(pagerState.currentPage + 1) } },
            )
        } else {
            DgPrimaryButton(text = stringResource(R.string.get_started), onClick = onComplete)
        }
    }
}
